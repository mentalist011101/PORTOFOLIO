import { readdir, readFile } from "node:fs/promises";
import path from "node:path";

import { marked } from "marked";

import type { ContentLang, Explainer, ExplainerLevel, Poem, Reflection } from "@/types";

/**
 * Chaque texte est un fichier de content/<rubrique>/, écrit dans la langue de son
 * champ `lang`. Sa traduction, quand elle existe, a le même nom de fichier dans le
 * sous-dossier de l'autre langue : content/reflections/en/mon-texte.md traduit
 * content/reflections/mon-texte.md. On y redonne seulement les champs de texte
 * (title, short, summary, tldr) et le corps ; la date, les thèmes, le niveau et la
 * vidéo restent ceux de l'original.
 *
 * Les fonctions ci-dessous rendent chaque texte dans la langue demandée quand il
 * y existe, sinon dans sa langue d'origine. `available` liste les langues où il existe.
 */
export async function getReflections(locale: ContentLang): Promise<readonly Reflection[]> {
	const entries = await readLocalized("reflections", locale);

	return entries
		.map(({ slug, meta, body, available }): Reflection => {
			const title = text(meta, "title", slug);
			return {
				slug,
				demo: meta.demo === "true",
				title,
				short: meta.short ?? title,
				date: text(meta, "date", slug),
				lang: lang(meta, slug),
				summary: text(meta, "summary", slug),
				themes: list(meta.themes),
				available,
				readingTime: readingTime(body),
				html: marked.parse(body, { async: false }),
			};
		})
		.sort((a, b) => b.date.localeCompare(a.date));
}

export async function getExplainers(locale: ContentLang): Promise<readonly Explainer[]> {
	const entries = await readLocalized("explainers", locale);

	return entries
		.map(
			({ slug, meta, body, available }): Explainer => ({
				slug,
				demo: meta.demo === "true",
				title: text(meta, "title", slug),
				date: text(meta, "date", slug),
				lang: lang(meta, slug),
				summary: text(meta, "summary", slug),
				level: level(meta, slug),
				tldr: text(meta, "tldr", slug),
				video: meta.video,
				available,
				readingTime: readingTime(body),
				html: marked.parse(body, { async: false }),
			}),
		)
		.sort((a, b) => b.date.localeCompare(a.date));
}

export async function getPoems(locale: ContentLang): Promise<readonly Poem[]> {
	const entries = await readLocalized("poems", locale);

	return entries
		.map(
			({ slug, meta, body, available }): Poem => ({
				slug,
				demo: meta.demo === "true",
				title: text(meta, "title", slug),
				date: text(meta, "date", slug),
				lang: lang(meta, slug),
				author: meta.author,
				available,
				stanzas: body
					.trim()
					.split(/\n\s*\n/)
					.map((stanza) => stanza.split("\n").map((line) => line.trimEnd())),
			}),
		)
		.sort((a, b) => b.date.localeCompare(a.date));
}

export class ContentError extends Error {
	constructor(file: string, problem: string) {
		super(`content/${file}: ${problem}`);
		this.name = "ContentError";
	}
}

const CONTENT_DIR = path.join(process.cwd(), "content");

interface Entry {
	readonly slug: string;
	readonly meta: Readonly<Record<string, string>>;
	readonly body: string;
}

interface LocalizedEntry extends Entry {
	readonly available: readonly ContentLang[];
}

/** Champs qu'une traduction peut remplacer ; les autres viennent toujours de l'original. */
const TRANSLATABLE = ["title", "short", "summary", "tldr", "author"] as const;
const LANGS: readonly ContentLang[] = ["en", "fr"];

async function readLocalized(folder: string, locale: ContentLang): Promise<readonly LocalizedEntry[]> {
	const originals = await readEntries(folder);
	const translations = new Map<ContentLang, ReadonlyMap<string, Entry>>();
	for (const code of LANGS) {
		const entries = await readEntries(folder, code);
		translations.set(code, new Map(entries.map((entry) => [entry.slug, entry])));
	}

	return originals.map((original) => {
		const originalLang = lang(original.meta, original.slug);
		const available = LANGS.filter((entry) => entry === originalLang || translations.get(entry)?.has(original.slug));
		const translation = locale === originalLang ? undefined : translations.get(locale)?.get(original.slug);
		if (translation === undefined) {
			return { ...original, available };
		}

		const meta: Record<string, string> = { ...original.meta, lang: locale };
		for (const key of TRANSLATABLE) {
			const value = translation.meta[key];
			if (value !== undefined && value !== "") {
				meta[key] = value;
			}
		}
		return { slug: original.slug, meta, body: translation.body, available };
	});
}

/** Les textes d'une rubrique, ou de son sous-dossier de traductions (absent : aucune traduction). */
async function readEntries(folder: string, translations?: ContentLang): Promise<readonly Entry[]> {
	const directory = translations === undefined ? path.join(CONTENT_DIR, folder) : path.join(CONTENT_DIR, folder, translations);
	const names = await readdir(directory).catch((error: unknown) => {
		if (translations !== undefined) {
			return [];
		}
		throw error;
	});
	const files = names.filter((file) => file.endsWith(".md"));

	return Promise.all(
		files.map(async (file) => {
			const source = (await readFile(path.join(directory, file), "utf8")).replace(/\r\n/g, "\n");
			const match = /^---\n([\s\S]*?)\n---\n?([\s\S]*)$/.exec(source);
			if (match === null) {
				throw new ContentError(`${folder}/${file}`, "missing the --- header block");
			}

			const [, header = "", body = ""] = match;
			return { slug: file.slice(0, -3), meta: parseHeader(header), body };
		}),
	);
}

// Sous-ensemble volontairement minimal du YAML : `clé: valeur` et `clé: [a, b]`.
function parseHeader(header: string): Record<string, string> {
	const meta: Record<string, string> = {};
	for (const line of header.split("\n")) {
		const separator = line.indexOf(":");
		if (separator > 0) {
			meta[line.slice(0, separator).trim()] = line
				.slice(separator + 1)
				.trim()
				.replace(/^"(.*)"$/, "$1");
		}
	}
	return meta;
}

function text(meta: Readonly<Record<string, string>>, key: string, slug: string): string {
	const value = meta[key];
	if (value === undefined || value === "") {
		throw new ContentError(slug, `missing "${key}" in the header`);
	}
	return value;
}

function lang(meta: Readonly<Record<string, string>>, slug: string): ContentLang {
	const value = text(meta, "lang", slug);
	if (value !== "en" && value !== "fr") {
		throw new ContentError(slug, `lang must be "en" or "fr", got "${value}"`);
	}
	return value;
}

function level(meta: Readonly<Record<string, string>>, slug: string): ExplainerLevel {
	const value = text(meta, "level", slug);
	if (value !== "beginner" && value !== "intermediate" && value !== "advanced") {
		throw new ContentError(slug, `level must be "beginner", "intermediate" or "advanced", got "${value}"`);
	}
	return value;
}

function readingTime(body: string): number {
	return Math.max(1, Math.round(body.split(/\s+/).filter(Boolean).length / 220));
}

function list(value: string | undefined): readonly string[] {
	return (value ?? "")
		.replace(/^\[|\]$/g, "")
		.split(",")
		.map((item) => item.trim())
		.filter(Boolean);
}
