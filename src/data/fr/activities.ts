import type { Translations } from "@/i18n/overlay";
import type { Activity } from "@/types";

export const activitiesFr: Translations<Activity, "title" | "location" | "summary" | "highlights" | "photos"> = {
	"cansd-datatour-2025": {
		title: "Coupe d'Afrique des Nations en Science des Données — phase nationale",
		location: "Cameroun",
		summary:
			"Une coupe de data science à l'échelle de l'Afrique. J'ai participé à la phase nationale pour le Cameroun : trois semaines de travail sur les défis de données de la compétition.",
		photos: [
			{ src: "/images/datatour-team.jpeg", alt: "Carte d'équipe du DataTour 2025" },
			{ src: "/images/credential-cansd-datatour.jpeg", alt: "Attestation de participation, CANSD DataTour 2025" },
		],
	},
};
