import type { Translations } from "@/i18n/overlay";
import type { GalleryItem } from "@/types";

export const galleryFr: Translations<GalleryItem, "alt" | "caption"> = {
	portrait: { alt: "Luciano Fokouo Saadie sur le campus de l'ENSPY" },
	"lesson-assistant": { alt: "Le prototype de l'assistant de préparation de leçons", caption: "Assistant de leçons — prototype" },
	datatour: { alt: "Carte d'équipe du DataTour 2025", caption: "DataTour 2025, carte d'équipe" },
	"whatsapp-agent": { alt: "Le workflow de l'agent WhatsApp", caption: "Deux agents, une mémoire" },
	"ai-engineer": { alt: "Certificat DataCamp AI Engineer for Data Scientists Associate" },
	bigquery: { alt: "Le tableau de bord e-commerce construit sur BigQuery" },
	cansd: { alt: "Attestation de participation, CANSD DataTour 2025", caption: "CANSD, phase nationale" },
	electricity: { alt: "Décomposition saisonnière de la série d'électricité britannique", caption: "Saisonnalité et résidus" },
};
