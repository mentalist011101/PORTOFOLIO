import { HeaderClient } from "@/components/layout/HeaderClient";
import { getNavigation } from "@/i18n/data";
import { localize } from "@/i18n/paths";
import { getI18n } from "@/i18n/server";

/** Prépare les textes et les liens dans la langue de la page, puis laisse l'en-tête interactif au client. */
export async function Header() {
	const { locale, t } = await getI18n();

	return <HeaderClient locale={locale} labels={t.header} navigation={getNavigation(locale)} home={localize(locale, "/#top")} />;
}
