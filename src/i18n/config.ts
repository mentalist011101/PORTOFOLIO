/**
 * Langues du site. L'anglais reste la langue par défaut : c'est celle du site
 * avant le passage au bilingue, et celle d'un lecteur qui ne parle ni l'une ni l'autre.
 */
export const locales = ["en", "fr"] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "en";

/** Cookie posé par le sélecteur de langue ; le proxy le lit avant l'en-tête Accept-Language. */
export const localeCookie = "NEXT_LOCALE";

export function isLocale(value: string | undefined): value is Locale {
	return value !== undefined && (locales as readonly string[]).includes(value);
}

export const localeNames: Record<Locale, string> = {
	en: "English",
	fr: "Français",
};

/** Balises Open Graph (`og:locale`). */
export const ogLocales: Record<Locale, string> = {
	en: "en_GB",
	fr: "fr_FR",
};

/** Formats de date : anglais britannique, comme avant le passage au bilingue. */
export const dateLocales: Record<Locale, string> = {
	en: "en-GB",
	fr: "fr-FR",
};
