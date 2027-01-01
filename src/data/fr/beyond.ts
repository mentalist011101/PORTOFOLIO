import type { BeyondChapter, BeyondSection } from "@/data/beyond";

interface ChapterText {
	readonly name: string;
	readonly tagline: string;
	readonly summary: string;
	readonly sections: Readonly<Record<string, Pick<BeyondSection, "label" | "note">>>;
}

export const chaptersFr: Readonly<Record<BeyondChapter["slug"], ChapterText>> = {
	mind: {
		name: "Tête",
		tagline: "ce que je pense, ce que je fais",
		summary:
			"Les événements où je vais, ce que je pense de l'IA et du monde qu'elle change, et des idées de mon domaine rendues simples.",
		sections: {
			activities: { label: "Activités", note: "conférences, hackathons, bénévolat" },
			reflections: { label: "Réflexions", note: "l'IA, la société, et ce qui vient ensuite" },
			explainers: { label: "Vulgarisation", note: "des idées rendues simples, à l'écrit puis en vidéo" },
		},
	},
	heart: {
		name: "Cœur",
		tagline: "ce que j'aime, sans raison",
		summary: "Un petit recueil de poèmes, les parties que je gagne et perds sur chess.com, et ce à quoi je reviens toujours.",
		sections: {
			poetry: { label: "Poésie", note: "un petit recueil, en deux langues" },
			chess: { label: "Échecs", note: "en direct de chess.com" },
			inspirations: { label: "Inspirations", note: "vidéos, design, robotique — ce qui m'est resté" },
		},
	},
};
