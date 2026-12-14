import type { Activity } from "@/types";

export const activities: readonly Activity[] = [
	{
		id: "cansd-datatour-2025",
		demo: false,
		title: "Coupe d'Afrique des Nations en Science des Données — national phase",
		organiser: "Data Afrique Hub · DataTour 2025",
		kind: "competition",
		role: "participant",
		start: "2025-10-11",
		end: "2025-11-01",
		location: "Cameroon",
		summary: "Africa-wide data science cup. I took part in the national phase for Cameroon, three weeks of work on the competition's data challenges.",
		photos: [
			{ src: "/images/datatour-team.jpeg", alt: "DataTour 2025 team card" },
			{ src: "/images/credential-cansd-datatour.jpeg", alt: "Certificate of participation, CANSD DataTour 2025" },
		],
	},
];
