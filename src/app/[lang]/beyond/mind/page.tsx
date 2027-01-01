import type { Metadata } from "next";

import { Chapter } from "@/components/beyond/Chapter";
import { profile } from "@/data/profile";
import { isLocale } from "@/i18n/config";
import { pageMetadata } from "@/i18n/paths";
import { getDictionary } from "@/i18n/server";
import { Activities } from "@/sections/beyond/Activities";
import { Explainers } from "@/sections/beyond/Explainers";
import { Reflections } from "@/sections/beyond/Reflections";

export async function generateMetadata({ params }: PageProps<"/[lang]/beyond/mind">): Promise<Metadata> {
	const { lang } = await params;
	if (!isLocale(lang)) {
		return {};
	}
	const t = getDictionary(lang);
	return pageMetadata({ locale: lang, path: "/beyond/mind", title: t.meta.mindTitle, description: t.meta.mindDescription(profile.firstName) });
}

export default function MindPage() {
	return (
		<Chapter slug="mind">
			<Activities />
			<Reflections />
			<Explainers />
		</Chapter>
	);
}
