import type { Metadata } from "next";

import { Chapter } from "@/components/beyond/Chapter";
import { profile } from "@/data/profile";
import { isLocale } from "@/i18n/config";
import { pageMetadata } from "@/i18n/paths";
import { getDictionary } from "@/i18n/server";
import { Chess } from "@/sections/beyond/Chess";
import { Inspirations } from "@/sections/beyond/Inspirations";
import { Poetry } from "@/sections/beyond/Poetry";

export async function generateMetadata({ params }: PageProps<"/[lang]/beyond/heart">): Promise<Metadata> {
	const { lang } = await params;
	if (!isLocale(lang)) {
		return {};
	}
	const t = getDictionary(lang);
	return pageMetadata({ locale: lang, path: "/beyond/heart", title: t.meta.heartTitle, description: t.meta.heartDescription(profile.firstName) });
}

export default function HeartPage() {
	return (
		<Chapter slug="heart">
			<Poetry />
			<Chess />
			<Inspirations />
		</Chapter>
	);
}
