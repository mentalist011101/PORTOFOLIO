import type { Translations } from "@/i18n/overlay";
import type { Credential } from "@/types";

export const credentialsFr: Translations<Credential, "title" | "note"> = {
	"datacamp-ai-engineer-associate": { note: "Certifié le 5 mars 2026 — AEDS0014759833516." },
	"datacamp-ai-fundamentals": { note: "Certifié le 1er février 2026 — AIF0028944960490." },
	"dca-datacamp-scholarship": {
		title: "Bourse DCA × DataCamp",
		note: "Bourse donnant un accès complet à la plateforme DataCamp.",
	},
	"cansd-datatour-2025": {
		title: "Coupe d'Afrique des Nations en Science des Données — phase nationale",
		note: "Coupe de data science à l'échelle de l'Afrique ; participation active du 11 octobre au 1er novembre 2025, Cameroun.",
	},
};
