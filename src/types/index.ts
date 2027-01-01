export type ProjectCategory =
	| "Explainable AI"
	| "AI Agents"
	| "Computer Vision"
	| "NLP"
	| "Machine Learning"
	| "Data Science"
	| "Cloud & Edge"
	| "Automation";

export type ProjectStatus = "shipped" | "in-progress" | "research";

export interface Project {
	readonly id: string;
	/** true = placeholder content, safe to delete or overwrite. */
	readonly demo: boolean;
	readonly featured: boolean;
	readonly title: string;
	readonly tagline: string;
	readonly summary: string;
	readonly problem: string;
	readonly approach: string;
	readonly result: string;
	readonly category: ProjectCategory;
	readonly status: ProjectStatus;
	readonly period: string;
	readonly technologies: readonly string[];
	readonly githubUrl?: string;
	readonly demoUrl?: string;
	readonly image?: string;
}

export type ArticleStatus = "published" | "draft";

export interface Article {
	readonly id: string;
	readonly demo: boolean;
	readonly featured: boolean;
	readonly title: string;
	readonly abstract: string;
	readonly date: string;
	readonly category: string;
	readonly tags: readonly string[];
	readonly readingTime: number;
	readonly status: ArticleStatus;
	readonly url: string;
	readonly image?: string;
}

export interface ClassTalk {
	readonly id: string;
	readonly title: string;
	readonly date: string;
	readonly course: string;
	readonly supervisor: string;
	readonly format: "Slides" | "Report";
	readonly description: string;
	readonly coAuthors: readonly string[];
	readonly myPart?: string;
	readonly url: string;
}

export interface Repository {
	readonly id: string;
	readonly name: string;
	readonly label: string;
	readonly description: string;
	readonly language: string;
	readonly field: string;
	readonly url: string;
}

export interface GalleryItem {
	readonly id: string;
	readonly src: string;
	readonly alt: string;
	readonly caption: string;
	readonly href?: string;
	readonly ratio: "portrait" | "square" | "wide";
}

export interface SkillDomain {
	readonly id: string;
	readonly name: string;
	readonly stance: string;
	readonly skills: readonly string[];
	readonly evidence: string;
	readonly accent: "card" | "sun" | "azure" | "night";
}

export interface EducationEntry {
	readonly id: string;
	readonly demo: boolean;
	readonly institution: string;
	readonly location: string;
	readonly degree: string;
	readonly field: string;
	readonly start: string;
	readonly end: string;
	readonly distinction?: string;
	readonly description: string;
	readonly highlights: readonly string[];
	readonly metrics?: readonly EducationMetric[];
}

export interface EducationMetric {
	readonly label: string;
	readonly value: string;
}

export interface TechLogo {
	readonly name: string;
	readonly hex: string;
	/** Absent when the brand has no icon in simple-icons — the tile falls back to its name. */
	readonly path?: string;
}

export interface ExperienceEntry {
	readonly id: string;
	readonly demo: boolean;
	readonly organisation: string;
	readonly organisationUrl?: string;
	readonly position: string;
	readonly kind: string;
	readonly location: string;
	readonly start: string;
	readonly end: string;
	readonly description: string;
	readonly responsibilities: readonly string[];
	readonly achievements: readonly string[];
	readonly technologies: readonly string[];
}

export type CredentialKind = "certification" | "programme" | "competition" | "award";

export interface Credential {
	readonly id: string;
	readonly demo: boolean;
	readonly title: string;
	readonly issuer: string;
	readonly year: string;
	readonly kind: CredentialKind;
	readonly note?: string;
	readonly url?: string;
	readonly image?: string;
}

export interface Badge {
	readonly id: string;
	readonly title: string;
	readonly issuer: string;
	readonly date: string;
	readonly image: string;
	/** PDF du certificat, servi depuis public/. */
	readonly certificate: string;
	readonly verifyUrl?: string;
}

export type ActivityKind = "conference" | "hackathon" | "competition" | "volunteering" | "talk" | "workshop";

export type ActivityRole = "attended" | "organised" | "participant" | "speaker" | "volunteer";

export interface Activity {
	readonly id: string;
	readonly demo: boolean;
	readonly title: string;
	readonly organiser: string;
	readonly kind: ActivityKind;
	readonly role: ActivityRole;
	readonly start: string;
	readonly end?: string;
	readonly location: string;
	readonly summary: string;
	readonly highlights?: readonly string[];
	/** La première s'affiche en grand dans la vue agrandie, les suivantes en vignettes. */
	readonly photos?: readonly ActivityPhoto[];
	readonly url?: string;
}

export interface ActivityPhoto {
	readonly src: string;
	readonly alt: string;
}

export type ContentLang = "en" | "fr";

export interface Reflection {
	readonly slug: string;
	readonly demo: boolean;
	readonly title: string;
	/** Libellé court pour le graphe des idées ; le titre sinon. */
	readonly short: string;
	/** YYYY-MM-DD */
	readonly date: string;
	readonly lang: ContentLang;
	readonly summary: string;
	readonly themes: readonly string[];
	/** Langues dans lesquelles le texte existe : l'originale, plus ses traductions. */
	readonly available: readonly ContentLang[];
	readonly readingTime: number;
	readonly html: string;
}

export type ExplainerLevel = "beginner" | "intermediate" | "advanced";

export interface Explainer {
	readonly slug: string;
	readonly demo: boolean;
	readonly title: string;
	/** YYYY-MM-DD */
	readonly date: string;
	readonly lang: ContentLang;
	readonly summary: string;
	readonly level: ExplainerLevel;
	/** L'idée en une phrase, mise en avant en tête de la page. */
	readonly tldr: string;
	/** Identifiant YouTube (la partie après `v=`), quand la vidéo existe. */
	readonly video?: string;
	/** Langues dans lesquelles le texte existe : l'originale, plus ses traductions. */
	readonly available: readonly ContentLang[];
	readonly readingTime: number;
	readonly html: string;
}

export interface Poem {
	readonly slug: string;
	readonly demo: boolean;
	readonly title: string;
	/** YYYY-MM-DD */
	readonly date: string;
	readonly lang: ContentLang;
	/** Absent pour mes poèmes ; renseigné pour un texte d'un autre auteur. */
	readonly author?: string;
	/** Langues dans lesquelles le poème existe : l'originale, plus ses traductions. */
	readonly available: readonly ContentLang[];
	readonly stanzas: readonly (readonly string[])[];
}

export type InspirationTopic = "design" | "robotics" | "ai" | "science" | "other";

interface InspirationBase {
	readonly id: string;
	readonly demo: boolean;
	readonly title: string;
	/** Auteur ou chaîne. */
	readonly by: string;
	readonly topic: InspirationTopic;
	/** Pourquoi ça m'a marqué, en une ou deux phrases. */
	readonly note: string;
	readonly lang: ContentLang;
}

export type Inspiration =
	| (InspirationBase & { readonly kind: "video"; readonly youtube: string })
	| (InspirationBase & { readonly kind: "link"; readonly url: string });

export type ChessTimeClass = "rapid" | "blitz" | "bullet";

export interface RatingPoint {
	/** YYYY-MM */
	readonly month: string;
	readonly rating: number;
}

export interface ChessTimeControl {
	readonly timeClass: ChessTimeClass;
	readonly current: number;
	readonly best?: number;
	readonly bestGameUrl?: string;
	readonly record: { readonly win: number; readonly loss: number; readonly draw: number };
	readonly history: readonly RatingPoint[];
}

export interface ChessPlayer {
	readonly username: string;
	readonly rating: number;
}

export interface ChessGame {
	readonly url: string;
	readonly fen: string;
	readonly timeClass: string;
	/** YYYY-MM-DD */
	readonly date: string;
	readonly color: "white" | "black";
	readonly me: ChessPlayer;
	readonly opponent: ChessPlayer;
	readonly outcome: "won" | "lost" | "drew";
	/** Code chess.com du perdant ou de la nulle : checkmated, resigned, timeout, agreed… */
	readonly reason: string;
}

export type ChessProfileResult =
	| { readonly ok: true; readonly controls: readonly ChessTimeControl[]; readonly latestGame?: ChessGame }
	| { readonly ok: false };

export type ThesisRequestResult =
	| { readonly ok: true }
	| { readonly ok: false; readonly reason: "invalid" | "unavailable" };

export interface KnowledgeEntry {
	readonly id: string;
	readonly topic: string;
	readonly keywords: readonly string[];
	readonly answer: string;
	readonly followUps: readonly string[];
	readonly link?: { readonly label: string; readonly href: string };
}
