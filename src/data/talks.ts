import type { ClassTalk } from "@/types";

// date accepts "YYYY-MM" when the document only gives the month.
export const talks: readonly ClassTalk[] = [
	{
		id: "erp-dlec",
		title: "Une solution ERP pour une entreprise commerciale : Axelor Open Suite chez DLEC",
		date: "2026-12-15",
		course: "Analyse et gestion des ERP",
		supervisor: "Dr Kakeu",
		format: "Slides",
		description:
			"Defence of an ERP project for a real trading company. Axelor installs on an empty database by script in about eight minutes, against several days by hand; an assistant reads and writes in the ERP through ten read and ten write tools; a showcase site is fed by the same catalogue.",
		coAuthors: ["TCHUISSEU Serena Nicole", "JIANKAM Samuel", "OBOUNOU ONDOA Yvana", "MAILANG Nafissatou"],
		myPart: "context and objectives, then the assistant and the showcase site",
		url: "/research/talks/soutenance-erp-dlec.pdf",
	},
	{
		id: "echolens",
		title: "EchoLens : analyse multitâche d'un signal audio",
		date: "2026-12-09",
		course: "Traitement multimédia des données",
		supervisor: "Dr Aurelle Tchagna",
		format: "Slides",
		description:
			"One audio clip, three readings: what is said, the emotion it carries, and the sound events around it. Pretrained encoders beat models trained from scratch (macro F1 about 0.76 against 0.65), and on French speech mHuBERT reaches 0.67 where the others stay near 0.45.",
		coAuthors: ["OYONO Daniella", "TCHUISSEU Serena", "DIFFO DONGMO Steve"],
		myPart: "sound as a signal, the project, and the method",
		url: "/research/talks/soutenance-echolens.pdf",
	},
	{
		id: "financial-credit-risk",
		title: "Du risque financier au risque de crédit : mesurer, comprendre et gérer",
		date: "2026-12-08",
		course: "Gestion quantitative du risque des finances",
		supervisor: "Dr Bindjeme Ella Térence",
		format: "Report",
		description:
			"A 46-page report that narrows from financial risk in general to credit risk. My chapter ends on a scoring exercise with German Credit: logistic regression holds its own against random forest and gradient boosting in cross-validation (test AUC 0.79), and SHAP shows what drives each decision.",
		coAuthors: ["OYONO DANIELLE Lynn Sha", "NFONYELE ABADOMA Franz Raymond", "TSAKENG Claudy"],
		myPart: "general introduction, chapter 4 on credit risk, and coordination",
		url: "/research/talks/expose-risque-financier-credit.pdf",
	},
	{
		id: "lake-monoun",
		title: "Règles d'association et éruption limnique du lac Monoun",
		date: "2026-11",
		course: "Fouille de données",
		supervisor: "Dr Waffo",
		format: "Slides",
		description:
			"Did extreme weather precede the 1984 gas eruption of Lake Monoun? Forty-two years of daily weather mined with FP-Growth, against three hypotheses written before the results. All three were rejected: no extreme appears in the seven days before the eruption.",
		coAuthors: ["NGIADEM Princesse"],
		url: "/research/talks/presentation-lac-monoun.pdf",
	},
];
