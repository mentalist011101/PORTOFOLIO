import { notFound } from "next/navigation";
import { lang } from "next/root-params";

import { defaultLocale, isLocale } from "@/i18n/config";
import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionary";
import type { Dictionary } from "@/i18n/dictionaries/en";

export { getDictionary } from "@/i18n/dictionary";

/**
 * La langue de la page en cours, lue dans le segment `[lang]` depuis n'importe quel
 * composant serveur, sans la faire passer de composant en composant.
 */
export async function getLocale(): Promise<Locale> {
	const value = await lang();
	if (!isLocale(value)) {
		notFound();
	}
	return value;
}

/** Pour la page 404 : ne relance jamais `notFound()`, retombe sur la langue par défaut. */
export async function getLocaleOrDefault(): Promise<Locale> {
	const value = await lang().catch(() => undefined);
	return isLocale(value) ? value : defaultLocale;
}

/** Langue et dictionnaire de la page en cours. */
export async function getI18n(): Promise<{ readonly locale: Locale; readonly t: Dictionary }> {
	const locale = await getLocale();
	return { locale, t: getDictionary(locale) };
}
