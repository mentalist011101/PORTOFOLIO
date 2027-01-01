import type { Translations } from "@/i18n/overlay";
import type { SkillDomain } from "@/types";

export const skillsFr: Translations<SkillDomain, "name" | "stance" | "skills" | "evidence"> = {
	ai: {
		name: "Intelligence artificielle",
		stance: "Un modèle est une hypothèse sur les données. Ceux qui m'intéressent sont ceux qui survivent à un jeu de test mis de côté.",
		skills: ["Machine learning", "Deep learning", "NLP", "Vision par ordinateur", "Transfer learning"],
		evidence: "Assistant de préparation de leçons, agent WhatsApp",
	},
	xai: {
		name: "Représentation des connaissances & raisonnement",
		stance: "L'explicabilité a été ma porte d'entrée. Ce que je veux maîtriser, c'est l'étape d'avant : mettre les connaissances dans le système, pour qu'une réponse puisse être vérifiée contre quelque chose.",
		skills: ["Analyse formelle de concepts", "Ontologies", "Raisonnement symbolique", "IA hybride", "SHAP", "Anchors", "Contrefactuels"],
		evidence: "Sangroya et al. (2019) reproduit — voir les notes plus bas",
	},
	"ai-engineering": {
		name: "Ingénierie IA",
		stance: "Mettre un modèle en production n'est pas une étape de déploiement : c'est l'essentiel du travail.",
		skills: ["RAG", "Agents IA", "Applications LLM", "MCP", "API", "FAISS", "Bancs d'évaluation"],
		evidence: "Assistant de préparation de leçons, agent WhatsApp",
	},
	"data-science": {
		name: "Data science",
		stance: "La moitié de chaque résultat vient du moment où l'on décide ce que les lignes veulent vraiment dire.",
		skills: ["Analyse exploratoire", "Modélisation statistique", "SQL", "R", "DAX", "BigQuery", "Construction de variables"],
		evidence: "Analyse e-commerce, décomposition de séries temporelles",
	},
	engineering: {
		name: "Génie logiciel",
		stance: "Le reproductible vaut mieux que l'astucieux. Ce que je ne peux pas relancer deux fois, je ne m'y fie pas une seule.",
		evidence: "Tous les projets ci-dessus",
	},
};
