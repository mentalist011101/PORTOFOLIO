import type { MetadataRoute } from "next";

import { profile } from "@/data/profile";
import { locales } from "@/i18n/config";
import type { Locale } from "@/i18n/config";
import { localize } from "@/i18n/paths";
import { getExplainers, getPoems, getReflections } from "@/lib/content";

/**
 * Chaque page dans chaque langue où elle existe, avec ses équivalents (hreflang) :
 * les moteurs trouvent la version française et la version anglaise sans deviner.
 */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
	const base = profile.siteUrl;
	const url = (locale: Locale, path: string) => new URL(localize(locale, path), base).toString();

	const entry = (path: string, available: readonly Locale[] = locales, priority = 0.6): MetadataRoute.Sitemap =>
		available.map((locale) => ({
			url: url(locale, path),
			changeFrequency: "monthly" as const,
			priority,
			alternates: { languages: Object.fromEntries(available.map((other) => [other, url(other, path)])) },
		}));

	const [reflections, explainers, poems] = await Promise.all([getReflections("en"), getExplainers("en"), getPoems("en")]);

	return [
		...entry("/", locales, 1),
		...entry("/beyond", locales, 0.7),
		...entry("/beyond/mind", locales, 0.7),
		...entry("/beyond/heart", locales, 0.7),
		...reflections.map((text) => entry(`/beyond/reflections/${text.slug}`, text.available)).flat(),
		...explainers.map((text) => entry(`/beyond/explainers/${text.slug}`, text.available)).flat(),
		...poems.map((poem) => entry(`/beyond/poetry/${poem.slug}`, poem.available, 0.4)).flat(),
	];
}
