import type { Translations } from "@/i18n/overlay";
import type { ExperienceEntry } from "@/types";

type ExperienceText = "position" | "kind" | "location" | "start" | "end" | "description" | "responsibilities" | "achievements";

export const experienceFr: Translations<ExperienceEntry, ExperienceText> = {
	"valione-services": {
		position: "Ingénieur IA",
		kind: "Stage professionnel, en cours",
		location: "Yaoundé, Cameroun",
		start: "mars 2026",
		end: "aujourd'hui",
		description:
			"Commencé en mars 2026 comme un stage professionnel de six mois, prolongé depuis et toujours en cours en parallèle du Master. Développement backend d'un agent IA qui administre des environnements Microsoft 365. Le plus intéressant n'était pas le modèle : c'était de décider ce qu'un modèle de langage a le droit de voir et de faire dans un tenant, et de rendre les outils qu'il appelle assez bien décrits pour qu'il s'en serve correctement.",
		responsibilities: [
			"Construction du backend d'un agent qui automatise l'administration de Microsoft 365",
			"Conception des outils par lesquels les modèles de langage accèdent aux données de Microsoft Graph et les exploitent",
			"Travail sur l'orchestration agentique, la gestion du contexte et l'intégration des modèles",
		],
		achievements: [
			"Une couche d'outils sur Microsoft Graph qu'un modèle peut appeler sans qu'on lui décrive la forme de l'API dans le prompt",
			"Une gestion du contexte qui garde utilisable une longue conversation d'administration au lieu de la tronquer",
		],
	},
	irex: {
		position: "Stagiaire développeur IA",
		kind: "Stage de trois mois",
		location: "Yaoundé, Cameroun",
		start: "juin 2025",
		end: "août 2025",
		description:
			"Conception, indexation vectorielle et déploiement conteneurisé d'un système à génération augmentée par recherche pour interroger des documents internes à travers un LLM. C'est aussi pour ce stage que les deux articles plus bas portent la signature IREX — les rédiger faisait partie du travail.",
		responsibilities: [
			"Construction de la chaîne RAG : ingestion des documents, indexation vectorielle et recherche avec RAGFlow",
			"Conteneurisation du service et mise derrière Nginx",
			"Mise en place d'une chaîne CI/CD GitLab pour le déploiement",
		],
		achievements: [
			"Un assistant d'interrogation de documents déployé et joignable, pas seulement montré en local",
			"Deux articles techniques publiés sur le blog d'IREX, dont l'article sur le NLP cité dans la partie Recherche",
		],
	},
};
