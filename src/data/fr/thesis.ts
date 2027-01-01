import type { thesis } from "@/data/thesis";
import type { Loosen } from "@/i18n/overlay";

export const thesisFr: Partial<Loosen<typeof thesis>> = {
	gloss:
		"Mesurer l'incertitude structurelle par l'analyse factorielle formelle des données (AFC, factorisation de matrices booléennes) pour valider les prédictions d'un modèle de deep learning.",
	question:
		"Comment des facteurs structurels, induits des données par l'analyse factorielle formelle, peuvent-ils mesurer l'incertitude d'une prédiction faite par un modèle de deep learning — de façon efficace et interprétable — afin de valider ses prédictions ?",
	summary:
		"La confiance softmax d'un réseau ne dit rien de la cohérence d'une prédiction avec les régularités réellement présentes dans ses données d'entraînement. Le mémoire construit un ensemble de classifieurs à partir de facteurs formels, le fait tourner aux côtés du réseau sans le modifier, et transforme leur désaccord en une mesure d'incertitude qui nomme aussi les attributs qui contredisent la prédiction — comparée à la confiance softmax, au temperature scaling, au MC dropout et au trust score. L'hypothèse peut échouer ; un résultat négatif bien caractérisé fait partie du plan.",
	defence: "août 2027",
	phaseOne:
		"Les trois premiers modules sont écrits de zéro et testés : binarisation, extraction de facteurs (GreCon, GreConD) et classifieurs à base de facteurs, vérifiés contre fcapy et PyBMF — avec deux écarts trouvés dans le GreConD de PyBMF. Sur les données de diabète Pima, les classifieurs à facteurs reproduisent l'exactitude de 0,66 de Makhalova et Trnecka mais restent sous une régression logistique (0,74) : avec cette binarisation, 24 des 26 facteurs ne contiennent qu'un seul attribut, ils n'ajoutent donc aucune structure que les attributs ne portaient déjà. Ce diagnostic a fixé la direction des phases suivantes.",
};
