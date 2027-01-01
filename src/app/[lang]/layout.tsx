import type { Metadata, Viewport } from "next";
import { Archivo, Inter, JetBrains_Mono, Newsreader } from "next/font/google";
import { notFound } from "next/navigation";

import { isLocale, locales } from "@/i18n/config";
import { getProfile } from "@/i18n/data";
import { pageMetadata } from "@/i18n/paths";
import { getDictionary } from "@/i18n/server";

import "../globals.css";

const archivo = Archivo({ subsets: ["latin"], variable: "--font-archivo", display: "swap" });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono-face", display: "swap" });
const newsreader = Newsreader({ subsets: ["latin"], style: ["normal", "italic"], variable: "--font-newsreader", display: "swap" });

export const dynamicParams = false;

export function generateStaticParams() {
	return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
	const { lang } = await params;
	if (!isLocale(lang)) {
		return {};
	}

	const t = getDictionary(lang);
	const profile = getProfile(lang);
	const title = `${profile.fullName} — ${profile.title}`;

	return {
		...pageMetadata({ locale: lang, path: "/", title, description: t.meta.description }),
		metadataBase: new URL(profile.siteUrl),
		title: { default: title, template: `%s · ${profile.fullName}` },
		keywords: [
			"Luciano Fokouo Saadie",
			"AI Engineer",
			"Ingénieur IA",
			"Data Scientist",
			"Explainable AI",
			"IA explicable",
			"Machine Learning",
			"Deep Learning",
			"ENSPY",
			"Université de Yaoundé I",
			"RAG",
			"AI Agents",
		],
		authors: [{ name: profile.fullName, url: profile.siteUrl }],
		creator: profile.fullName,
		twitter: { card: "summary_large_image", title, description: t.meta.description },
		robots: { index: true, follow: true },
	};
}

export const viewport: Viewport = {
	themeColor: "#f7f3ea",
	colorScheme: "light dark",
};

// Clair par défaut : le mode sombre ne s'applique que si le visiteur l'a choisi,
// jamais d'après la préférence système.
const themeInitScript = `
(function () {
	try {
		if (localStorage.getItem("theme") === "dark") document.documentElement.classList.add("dark");
	} catch (e) {}
})();
`;

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
	const { lang } = await params;
	if (!isLocale(lang)) {
		notFound();
	}

	const profile = getProfile(lang);
	const personSchema = {
		"@context": "https://schema.org",
		"@type": "Person",
		name: profile.fullName,
		jobTitle: profile.title,
		url: profile.siteUrl,
		email: `mailto:${profile.email}`,
		alumniOf: { "@type": "CollegeOrUniversity", name: profile.school },
		knowsAbout: ["Artificial Intelligence", "Explainable AI", "Machine Learning", "Data Science", "AI Engineering"],
		knowsLanguage: ["fr", "en"],
		sameAs: [profile.github, profile.linkedin],
	};

	return (
		<html
			lang={lang}
			// Défilement doux pour les ancres, mais saut instantané en haut lors d'un changement de page.
			data-scroll-behavior="smooth"
			suppressHydrationWarning
			className={`${archivo.variable} ${inter.variable} ${mono.variable} ${newsreader.variable}`}
		>
			<head>
				<script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
				<noscript>
					<style>{".reveal{opacity:1 !important}"}</style>
				</noscript>
				<script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }} />
			</head>
			<body>{children}</body>
		</html>
	);
}
