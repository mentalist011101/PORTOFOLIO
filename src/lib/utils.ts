import { dateLocales } from "@/i18n/config";
import type { Locale } from "@/i18n/config";

export function cx(...values: readonly (string | false | undefined)[]): string {
	return values.filter(Boolean).join(" ");
}

export function formatDate(iso: string, locale: Locale): string {
	return new Date(`${iso}T00:00:00Z`).toLocaleDateString(dateLocales[locale], {
		day: "numeric",
		month: "short",
		year: "numeric",
		timeZone: "UTC",
	});
}

export function formatMonth(month: string, locale: Locale): string {
	return new Date(`${month}-01T00:00:00Z`).toLocaleDateString(dateLocales[locale], {
		month: "short",
		year: "numeric",
		timeZone: "UTC",
	});
}

export function padIndex(index: number): string {
	return String(index + 1).padStart(2, "0");
}

/** Remplace `{clé}` dans un texte de dictionnaire destiné à un composant client. */
export function fill(template: string, values: Readonly<Record<string, string | number>>): string {
	return template.replace(/\{(\w+)\}/g, (match, key: string) => (key in values ? String(values[key]) : match));
}
