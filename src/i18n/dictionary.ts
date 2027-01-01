import type { Locale } from "@/i18n/config";
import { en } from "@/i18n/dictionaries/en";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { fr } from "@/i18n/dictionaries/fr";

const dictionaries: Record<Locale, Dictionary> = { en, fr };

/** Sans dépendance au segment de route : utilisable aussi dans une API ou un module partagé. */
export function getDictionary(locale: Locale): Dictionary {
	return dictionaries[locale];
}
