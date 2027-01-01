import type { Metadata } from "next";

import { profile } from "@/data/profile";
import { locales, ogLocales } from "@/i18n/config";
import type { Locale } from "@/i18n/config";

/**
 * Préfixe un chemin du site par sa langue : `localize("fr", "/beyond")` → `/fr/beyond`,
 * `localize("en", "/#about")` → `/en#about`. Les adresses externes, les ancres seules
 * (`#projects`) et les fichiers de public/ (`/cv/…pdf`) sont rendus tels quels.
 */
export function localize(locale: Locale, href: string): string {
	if (!href.startsWith("/") || href.startsWith("//") || /\.[a-z0-9]+$/i.test(href.split(/[?#]/)[0] ?? "")) {
		return href;
	}
	if (href === "/") {
		return `/${locale}`;
	}
	if (href.startsWith("/#") || href.startsWith("/?")) {
		return `/${locale}${href.slice(1)}`;
	}
	return `/${locale}${href}`;
}

/** Remplace la langue en tête d'un chemin déjà localisé : `/fr/beyond/mind` → `/en/beyond/mind`. */
export function switchLocale(pathname: string, target: Locale): string {
	const rest = pathname.replace(/^\/(en|fr)(?=\/|$)/, "");
	return localize(target, rest === "" ? "/" : rest);
}

interface PageMetadataInput {
	readonly locale: Locale;
	/** Chemin sans la langue, par exemple `/beyond/mind` ou `/` pour l'accueil. */
	readonly path: string;
	readonly title?: Metadata["title"];
	readonly description?: string;
	/** Langues dans lesquelles la page existe vraiment ; toutes par défaut. */
	readonly available?: readonly Locale[];
	/** Langue de la version de référence, quand la page n'existe pas dans `locale`. */
	readonly canonicalLocale?: Locale;
}

/**
 * Canonical, hreflang et og:locale d'une page. Une page qui n'a pas de version dans la
 * langue demandée (un texte non traduit) pointe son canonical vers la version originale,
 * pour que les moteurs ne voient pas deux fois le même texte.
 */
export function pageMetadata({ locale, path, title, description, available = locales, canonicalLocale }: PageMetadataInput): Metadata {
	const languages: Record<string, string> = {};
	for (const entry of available) {
		languages[entry] = localize(entry, path);
	}
	// x-default : l'adresse sans langue, que le proxy redirige selon le navigateur du lecteur.
	languages["x-default"] = available.length === locales.length ? path : localize(available[0] ?? locale, path);

	return {
		...(title === undefined ? {} : { title }),
		...(description === undefined ? {} : { description }),
		alternates: {
			canonical: localize(canonicalLocale ?? locale, path),
			languages,
		},
		openGraph: {
			// Un `openGraph` de page remplace celui du layout : type et nom du site sont redonnés ici.
			type: "website",
			siteName: profile.fullName,
			locale: ogLocales[locale],
			alternateLocale: available.filter((entry) => entry !== locale).map((entry) => ogLocales[entry]),
			...(title === undefined || typeof title !== "string" ? {} : { title }),
			...(description === undefined ? {} : { description }),
			url: localize(locale, path),
		},
	};
}
