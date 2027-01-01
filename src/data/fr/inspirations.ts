import type { Inspiration } from "@/types";

/** Seule la note change de langue ; le titre et l'auteur restent ceux de l'œuvre. */
export const inspirationsFr: Readonly<Record<string, Partial<Pick<Inspiration, "note">>>> = {
	"neural-network-3b1b": {
		note: "Ancien instituteur, j'aime une explication qui montre avant de calculer. C'est le modèle que je vise.",
	},
	"deep-learning-indaba": {
		note: "Le mouvement à l'origine d'IndabaX Cameroun, dont j'ai suivi plusieurs éditions : l'IA construite en Afrique.",
	},
	"karpathy-lets-build-gpt": {
		note: "Je construis des RAG et des agents au-dessus des LLM ; cette vidéo montre ce qu'il y a sous le capot.",
	},
};
