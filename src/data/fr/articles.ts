import type { Translations } from "@/i18n/overlay";
import type { Article } from "@/types";

export const articlesFr: Translations<Article, "title" | "abstract" | "category" | "tags"> = {
	"fca-xai-sangroya-reproduction": {
		title: "L'analyse formelle de concepts pour expliquer un modèle boîte noire — reproduction de Sangroya et al. (2019)",
		abstract:
			"Une reproduction complète et indépendante du cadre de Sangroya, Anantaram, Rawat et Rastogi pour expliquer un LSTM de prédiction du diabète par l'AFC et une ontologie du domaine — six points que l'article laisse non spécifiés, de l'architecture du LSTM à la règle de classification, chacun tranché et documenté. Les chiffres de prétraitement de l'article se révèlent inatteignables (aucune combinaison des étapes de nettoyage annoncées n'atteint le nombre d'échantillons revendiqué) ; la reproduction retrouve pourtant le même profil qualitatif que l'article — l'AFC bat le modèle en rappel, perd en précision — avec des valeurs absolues différentes, et c'est cela le résultat : la fidélité symbolique à une boîte noire dépend de choix que l'article source ne fixe jamais.",
		category: "IA explicable",
		tags: ["AFC", "XAI", "Reproductibilité", "Deep learning"],
	},
	"nlp-cest-quoi": {
		abstract:
			"Une longue introduction en français au traitement automatique du langage : d'où vient le domaine depuis 1954, comment la tokenisation et les embeddings transforment un texte en quelque chose qu'un modèle peut traiter, ce que le Transformer a changé, et où se situent vraiment les enjeux éthiques. Publié sur le blog d'IREX.",
		tags: ["NLP", "Transformers", "Embeddings", "IREX", "Français"],
	},
	"gitlab-branching": {
		abstract:
			"Un modèle de branches sur lequel une équipe peut vraiment s'accorder : main, rc et develop, les conventions de nommage qui vont avec, et les règles de merge request qui tiennent la production hors de portée d'un commit non relu. Publié sur le blog d'IREX.",
		tags: ["GitLab", "Git", "DevOps", "IREX", "Français"],
	},
	"fca-supervised-classification": {
		title: "La classification supervisée par analyse formelle de concepts, mécanisme par mécanisme",
		abstract:
			"En suivant l'état de l'art d'Azibi, Meddouri et Maddouri, ce travail reconstruit à la main — sur un même mini-jeu de données — la façon dont chaque famille de classifieurs fondés sur l'AFC (méthodes à treillis complet comme GRAND et GALOIS, à sous-treillis comme LEGAL, à couverture de concepts comme MDL/Krimp) traite la même instance ambiguë et multiclasse. Un exemple MDL détaillé aboutit à une classification sûre d'elle et, de façon traçable, fausse : bien compresser une classe n'est pas la même chose que discriminer entre les classes.",
		category: "Notes de recherche",
		tags: ["AFC", "Classification", "Interprétabilité"],
	},
	"anchors-local-explanations": {
		title: "Anchors : du mécanisme précision/couverture à une expérience contrôlée avec AnchorImage",
		abstract:
			"Une reconstruction de l'algorithme Anchors — précision, couverture, KL-LUCB, recherche en faisceau — suivie d'une expérience contrôlée avec AnchorImage (Alibi Explain) : une ancre de 4 superpixels sur une photo de chat tient à l'intérieur de la distribution de perturbations où elle a été trouvée (précision 0,95, revérifiée indépendamment), et échoue franchement sur quatre fonds hors distribution. L'écart entre les deux est le vrai résultat : la stabilité sous une distribution d'échantillonnage n'est pas de la causalité.",
		category: "IA explicable",
		tags: ["Anchors", "Alibi Explain", "Vision par ordinateur", "XAI"],
	},
	"interpretability-exploration-fca": {
		title: "Explorer l'interprétabilité : de l'IA explicable à l'analyse formelle de concepts",
		abstract:
			"Une carte de l'interprétabilité en machine learning en 70 diapositives, construite méthode par méthode : l'attribution par gradients et les Integrated Gradients (avec une expérience détaillée sur le chemin d'interpolation), LIME et son instabilité, SHAP, Anchors, les contrefactuels, puis les modèles interprétables par construction. La seconde moitié ouvre l'analyse formelle de concepts — contexte formel, treillis de concepts, opérateurs de dérivation — et l'étend à l'information incomplète par la théorie des possibilités, pour finir sur la question qui guide désormais la direction de recherche : une règle locale suffit-elle, ou expliquer un modèle demande-t-il une structure plus riche ?",
		category: "Notes de recherche",
		tags: ["IA explicable", "AFC", "Interprétabilité"],
	},
};
