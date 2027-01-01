import type { Inspiration } from "@/types";

/** Seule la note change de langue ; le titre et l'auteur restent ceux de l'œuvre. */
export const inspirationsFr: Readonly<Record<string, Partial<Pick<Inspiration, "note">>>> = {
	"neural-network-3b1b": {
		note: "Exemple à remplacer — une vidéo qui m'a marqué, et une ou deux lignes sur ce qui m'en est resté.",
	},
	"do-you-love-me": {
		note: "Exemple à remplacer — la vidéo de robotique que je revois toujours, et ce qu'elle a changé dans ma façon de voir les machines.",
	},
	"good-design-rams": {
		note: "Exemple à remplacer — une référence de design qui a formé mon goût, et le principe que je garderais si je ne pouvais en garder qu'un.",
	},
};
