import type { Translations } from "@/i18n/overlay";
import type { EducationEntry } from "@/types";

type EducationText = "location" | "degree" | "field" | "end" | "distinction" | "description" | "highlights" | "metrics";

const FIELD = "Sciences de l'ingénieur — Data Science (Humanités numériques)";

export function educationFr(thesis: {
	readonly title: string;
	readonly supervisors: readonly string[];
}): Translations<EducationEntry, EducationText> {
	return {
		"master-2": {
			location: "Yaoundé, Cameroun",
			field: FIELD,
			end: "2027 (en cours)",
			description:
				"Dernière année du Master, orientée vers la représentation des connaissances et le raisonnement : construire des systèmes dont les réponses peuvent être rattachées à quelque chose d'explicite plutôt qu'à la mémoire d'un modèle. La soutenance du mémoire est prévue en août 2027.",
			highlights: [
				`Mémoire : « ${thesis.title} », sous la direction de ${thesis.supervisors.join(" et ")}`,
				"Direction de recherche : représentation des connaissances, raisonnement symbolique et IA hybride",
				"Reproduction indépendante de Sangroya et al. (2019) — l'AFC et une ontologie pour expliquer un LSTM",
				"Travaux appliqués sur les systèmes à génération augmentée par recherche et les agents IA",
			],
		},
		"master-1": {
			location: "Yaoundé, Cameroun",
			field: FIELD,
			distinction: "Mention Très Bien · classé 1er",
			description:
				"Première année du Master, validée avec 60/60 crédits, une MGP de 3,59/4,0 et une moyenne de 16,58/20 — premier de la promotion. La même période a vu le début du stage d'ingénieur IA chez Valione Services.",
			metrics: [
				{ label: "Rang", value: "1er" },
				{ label: "Moyenne", value: "16,58/20" },
				{ label: "MGP", value: "3,59/4,0" },
				{ label: "Crédits", value: "60/60" },
			],
			highlights: [
				"Algorithmique avancée 19,40/20 · ingénierie des connaissances 19,28/20",
				"Apprentissage à partir de données numériques 18,70/20 · entrepôts de données 18,15/20",
				"Informatique décisionnelle et big data 17,88/20 · modèles linéaires et plans d'expériences 17,50/20",
				"Statistique bayésienne, analyse factorielle, analyse discriminante, recherche d'information",
			],
		},
		licence: {
			location: "Yaoundé, Cameroun",
			degree: "Licence",
			field: FIELD,
			distinction: "Mention Très Bien · 1er sur 17 en L3",
			description:
				"Trois années qui associent mathématiques, informatique et volet juridique et organisationnel du travail sur les données. Dernière année validée avec 60/60 crédits et une MGP de 3,22/4,0.",
			metrics: [
				{ label: "Rang L1", value: "3e sur 62" },
				{ label: "Rang L2", value: "5e sur 52" },
				{ label: "Rang L3", value: "1er sur 17" },
				{ label: "MGP (L3)", value: "3,22/4,0" },
			],
			highlights: [
				"Recherche opérationnelle 19,56/20 · modélisation mathématique 19,70/20",
				"Deep learning 17,80/20 · évaluation et optimisation de requêtes 17,45/20",
				"Machine learning, bases de données, Python pour la data science, statistique inférentielle",
				"Audit des systèmes d'information, droit du big data, data storytelling",
			],
		},
	};
}
