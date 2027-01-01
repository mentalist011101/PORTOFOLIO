import type { Locale } from "@/i18n/config";

/** Prévient qu'un texte s'affiche dans sa langue d'origine, faute de traduction. */
export function NotTranslated({ locale, message }: { readonly locale: Locale; readonly message: string }) {
	return (
		<p lang={locale} role="note" className="mt-8 rounded-[4px] border border-dashed border-rule-strong px-4 py-3 text-[0.875rem] text-ink-soft">
			{message}
		</p>
	);
}
