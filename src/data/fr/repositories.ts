import type { Translations } from "@/i18n/overlay";
import type { Repository } from "@/types";

export const repositoriesFr: Translations<Repository, "label" | "description" | "field"> = {
	"chat-pdf": {
		label: "Discuter avec ses PDF",
		description: "Répondre aux questions sur un document qu'on envoie, plutôt qu'à partir de ce dont le modèle se souvient.",
	},
	"medical-chatbot": {
		label: "Chatbot médical",
		description: "Un assistant de questions-réponses médicales construit de bout en bout dans un notebook.",
	},
	"netflix-recommender": {
		label: "Recommandation façon Netflix",
		description:
			"Une recherche sémantique sur les descriptions de films derrière un backend FastAPI, avec des filtres par catégorie, par type et par tonalité émotionnelle prédite du synopsis.",
		field: "Recommandation",
	},
	"book-recommender": {
		label: "Recommandation de livres",
		description: "Un système de recommandation de livres, construit comme une chaîne complète du notebook à l'application.",
		field: "Recommandation",
	},
	"job-recommender": {
		label: "Recommandation d'offres d'emploi",
		description: "Associer des profils de candidats à des offres d'emploi.",
		field: "Recommandation",
	},
	"housing-yaounde": {
		label: "Prix de l'immobilier à Yaoundé",
		description:
			"800 logements analysés pour trouver ce qui détermine vraiment leur valeur à Yaoundé, avec un modèle prédictif interactif construit sous Streamlit.",
	},
	"computer-vision-tf": {
		label: "Vision par ordinateur avec TensorFlow",
		description: "Un parcours guidé dans TensorFlow pour la vision, des bases au déploiement d'une solution à base de CNN.",
		field: "Vision",
	},
	"teen-phone-addiction": {
		label: "Addiction au smartphone chez les adolescents",
		description: "Détecter l'addiction au smartphone chez les adolescents à partir de données de comportement.",
	},
	imagegen: {
		description: "Une interface pour la génération d'images.",
		field: "IA générative",
	},
	"url-shorten": {
		label: "Raccourcisseur d'URL",
		description: "Un service de raccourcissement de liens — le petit projet web d'où viennent toutes les habitudes de backend.",
	},
};
