import type { Translations } from "@/i18n/overlay";
import type { ClassTalk } from "@/types";

export const talksFr: Translations<ClassTalk, "description" | "myPart"> = {
	"erp-dlec": {
		description:
			"Soutenance d'un projet ERP pour une vraie entreprise commerciale. Axelor s'installe sur une base vide par script en huit minutes environ, contre plusieurs jours à la main ; un assistant lit et écrit dans l'ERP à travers dix outils de lecture et dix outils d'écriture ; un site vitrine est alimenté par le même catalogue.",
		myPart: "contexte et objectifs, puis l'assistant et le site vitrine",
	},
	echolens: {
		description:
			"Un extrait audio, trois lectures : ce qui est dit, l'émotion qu'il porte et les événements sonores autour. Les encodeurs pré-entraînés battent les modèles entraînés de zéro (F1 macro d'environ 0,76 contre 0,65), et sur la parole française mHuBERT atteint 0,67 là où les autres restent vers 0,45.",
		myPart: "le son comme signal, le projet et la méthode",
	},
	"financial-credit-risk": {
		description:
			"Un rapport de 46 pages qui va du risque financier en général jusqu'au risque de crédit. Mon chapitre se termine sur un exercice de scoring avec German Credit : la régression logistique tient tête à la forêt aléatoire et au gradient boosting en validation croisée (AUC de test 0,79), et SHAP montre ce qui pèse dans chaque décision.",
		myPart: "introduction générale, chapitre 4 sur le risque de crédit, et coordination",
	},
	"lake-monoun": {
		description:
			"Une météo extrême a-t-elle précédé l'éruption de gaz du lac Monoun en 1984 ? Quarante-deux ans de météo quotidienne fouillés avec FP-Growth, face à trois hypothèses écrites avant les résultats. Les trois ont été rejetées : aucun extrême n'apparaît dans les sept jours qui précèdent l'éruption.",
	},
};
