import type { profile } from "@/data/profile";
import type { Loosen } from "@/i18n/overlay";

export const profileFr: Partial<Loosen<typeof profile>> = {
	title: "Ingénieur IA & Data Scientist",
	location: "Yaoundé, Cameroun",
	positioning:
		"Je construis des systèmes d'IA dont les réponses peuvent être vérifiées : des applications de modèles de langage ancrées dans des connaissances explicites et un raisonnement automatisé, pour les domaines où une mauvaise réponse a un coût.",
	intro: [
		"Je suis étudiant en Master de Sciences de l'ingénieur — Data Science à l'ENSPY, et ingénieur IA dans la pratique. L'essentiel de ce que j'ai construit jusqu'ici, c'est la partie qui sert les modèles de langage : des chaînes de recherche documentaire et des agents qui doivent répondre à partir d'une source, et non de ce dont le modèle se souvient par hasard.",
		"C'est en construisant ces systèmes que je me suis tourné vers la représentation des connaissances et le raisonnement automatisé. L'explicabilité a été ma porte d'entrée — les méthodes d'attribution, Anchors, puis l'analyse formelle de concepts — et elle m'a appris sa propre limite : une explication produite après coup ne rend pas un système fiable. Ce qui rend une réponse vérifiable, ce sont les connaissances que porte le système et le raisonnement auquel on peut le tenir.",
		"C'est la direction dans laquelle je travaille aujourd'hui : des systèmes hybrides, une structure symbolique aux côtés de modèles appris, pour les domaines où une mauvaise réponse a un coût — le droit en premier. L'objectif : la R&D en IA hybride, puis un doctorat.",
	],
	focus: [
		"Représentation des connaissances et raisonnement automatisé",
		"Modèles de langage ancrés dans des connaissances explicites",
		"Des réponses vérifiables dans les domaines à fort enjeu, à commencer par le droit",
	],
};
