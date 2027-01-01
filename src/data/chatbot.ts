import type { Locale } from "@/i18n/config";
import {
	getArticles,
	getBadges,
	getChapters,
	getEducation,
	getExperience,
	getProfile,
	getProjects,
	getSkillDomains,
	getThesis,
} from "@/i18n/data";
import { localize } from "@/i18n/paths";
import type { KnowledgeEntry } from "@/types";

export interface Knowledge {
	readonly knowledgeBase: readonly KnowledgeEntry[];
	readonly suggestedQuestions: readonly string[];
	readonly fallbackAnswer: string;
	readonly smallTalk: readonly { readonly triggers: readonly string[]; readonly answer: string }[];
}

/**
 * Answers are composed from the same data the page renders, so replacing a
 * project or an article updates the assistant without touching this file.
 * Keywords are shared by both languages: a question typed in French on the
 * English page (or the reverse) still finds its answer.
 */
export function buildKnowledge(locale: Locale): Knowledge {
	return locale === "fr" ? french() : english();
}

const KEYWORDS = {
	identity: ["who", "luciano", "you", "yourself", "about", "introduce", "presentation", "bio", "profile", "qui", "presente", "presenter", "profil"],
	studies: [
		"study", "studies", "school", "university", "enspy", "degree", "academic", "education", "background", "student", "diploma",
		"etudie", "etudes", "etudiant", "ecole", "universite", "diplome", "cursus", "formation", "parcours",
	],
	skills: [
		"skill", "skills", "technology", "technologies", "stack", "tools", "languages", "python", "typescript", "know", "competence", "expertise",
		"competences", "technos", "outils", "langages", "sait", "maitrise",
	],
	// Pas de "study" ici : la collision avec « what does he study » est plus coûteuse que le gain sur « case study ».
	projects: ["project", "projects", "built", "build", "portfolio", "case", "made", "created", "app", "repository", "projet", "projets", "construit", "realise", "realisations"],
	research: ["research", "interest", "interests", "phd", "master", "masters", "topic", "focus", "area", "science", "recherche", "interets", "sujet", "sujets", "doctorat", "these"],
	thesis: [
		"thesis", "dissertation", "memoire", "proposal", "uncertainty", "factor", "factors",
		"bmf", "boolean", "supervisor", "supervisors", "supervised", "defence", "defense",
		"incertitude", "facteurs", "factorielle", "encadreur", "encadreurs", "directeur", "soutenance",
	],
	xai: [
		"explainable", "explainability", "interpretability", "interpretable", "shap", "lime", "anchors", "gradients", "attribution", "xai", "counterfactual", "fca", "concept", "lattice",
		"explicable", "explicabilite", "interpretabilite", "contrefactuel", "afc", "treillis", "concepts",
	],
	aiEngineering: ["rag", "agent", "agents", "llm", "mcp", "retrieval", "engineering", "api", "production", "deploy", "vector", "embedding", "ingenierie", "deploiement", "vectoriel"],
	articles: [
		"article", "articles", "blog", "write", "writing", "written", "publication", "publications", "paper", "papers", "notes", "slides", "presentation", "read",
		"ecrit", "ecrits", "ecrire", "publie", "diapositives",
	],
	experience: [
		"experience", "internship", "intern", "job", "work", "professional", "company", "worked",
		"position", "role", "valione", "irex", "microsoft", "graph", "365", "tenant", "stage", "rag",
		"stagiaire", "emploi", "travail", "entreprise", "poste", "professionnelle",
	],
	credentials: [
		"certification", "certifications", "certificate", "award", "awards", "distinction", "competition", "achievement", "achievements", "prize", "honour", "honor",
		"certificat", "certificats", "prix", "bourse", "distinctions",
	],
	beyond: [
		"beyond", "hobby", "hobbies", "passion", "passions", "personal", "leisure", "fun", "chess", "poetry", "poem", "poems",
		"essay", "essays", "opinion", "opinions", "explainer", "explainers", "inspiration", "inspirations", "robotics",
		"design", "volunteering", "volunteer", "hackathon", "hackathons", "conference", "conferences", "outside", "spare", "clock",
		"loisir", "loisirs", "echecs", "poesie", "poeme", "poemes", "reflexion", "reflexions", "vulgarisation", "robotique", "benevolat", "personnel",
	],
	github: ["github", "code", "repository", "repositories", "repo", "source", "open", "depot", "depots"],
	contact: ["contact", "email", "mail", "reach", "linkedin", "hire", "recruit", "talk", "message", "available", "opportunity", "joindre", "contacter", "ecrire", "recruter", "disponible", "opportunite"],
	cv: ["cv", "resume", "download", "pdf", "curriculum", "telecharger"],
	location: ["where", "based", "location", "country", "cameroon", "yaounde", "live", "living", "from", "ou", "habite", "vit", "pays", "cameroun"],
	next: [
		"next", "future", "goal", "goals", "looking", "want", "plan", "plans", "ambition", "scholarship", "eiffel", "erasmus", "abroad", "going",
		"avenir", "objectif", "objectifs", "cherche", "veut", "projets", "etranger", "suite",
	],
	meta: ["how", "this", "work", "works", "chatbot", "assistant", "built", "made", "ai", "gpt", "model", "site", "website", "portfolio", "comment", "fonctionne", "marche", "ia", "modele"],
} as const;

function english(): Knowledge {
	const locale = "en";
	const profile = getProfile(locale);
	const education = getEducation(locale);
	const projects = getProjects(locale);
	const skillDomains = getSkillDomains(locale);
	const thesis = getThesis(locale);
	const experience = getExperience(locale);
	const currentDegree = education[0];

	return {
		knowledgeBase: [
			{
				id: "identity",
				topic: "Who Luciano is",
				keywords: KEYWORDS.identity,
				answer: `${profile.fullName} — ${profile.title}, based in ${profile.location}. ${profile.positioning} His work moved from data analysis towards machine learning, then towards the two things he spends most of his time on now: representing knowledge so that a system's answers can be checked, and engineering the systems that serve them.`,
				followUps: ["What does he study?", "What are his research interests?", "What has he built?"],
			},
			{
				id: "studies",
				topic: "Academic background",
				keywords: KEYWORDS.studies,
				answer: `He is in ${currentDegree?.degree ?? "a Master's"} at ${profile.school}, ${profile.university}, in the ${currentDegree?.field ?? "Data Science"} track. He finished Master 1 first of his cohort — GPA 3.59/4.0, 16.58/20 average, 60/60 credits — and he was first of 17 in the final year of the Licence, with mention Très Bien in both. The full timeline is in the Academic journey section.`,
				followUps: ["What is he researching?", "What certifications does he hold?", "Where is he going next?"],
				link: { label: "See the academic journey", href: "#journey" },
			},
			{
				id: "skills",
				topic: "Skills and technologies",
				keywords: KEYWORDS.skills,
				answer: `He works across ${skillDomains.length} domains: ${skillDomains.map((domain) => domain.name).join(", ")}. Day to day that means ${skillDomains
					.flatMap((domain) => domain.skills)
					.slice(0, 8)
					.join(", ")} — and the engineering around them: Python, TypeScript, Docker, PostgreSQL, Git.`,
				followUps: ["What projects prove that?", "What does he use for explainability?", "Does he do AI engineering?"],
				link: { label: "See what he builds", href: "#what-i-build" },
			},
			{
				id: "projects",
				topic: "Projects",
				keywords: KEYWORDS.projects,
				answer: `${projects.length} selected projects, each written up as problem → approach → result: ${projects
					.map((project) => `${project.title} (${project.category})`)
					.join(", ")}. The closest to his research interests is ${projects[0]?.title ?? "the featured project"} — ${projects[0]?.tagline.toLowerCase() ?? ""}.`,
				followUps: ["Tell me about explainable AI", "Does he work with LLMs?", "Where can I find his GitHub?"],
				link: { label: "Open the projects", href: "#projects" },
			},
			{
				id: "research",
				topic: "Research interests",
				keywords: KEYWORDS.research,
				answer: `Knowledge representation and automated reasoning, applied to systems built on language models. Explainability was the entry point — attribution methods, Anchors, then Formal Concept Analysis — and the reproduction of Sangroya et al. (2019) is where that reading turned into work of his own. The open question he is pursuing is how to ground an answer in explicit knowledge rather than explain it after the fact, in domains where a wrong answer costs something. He is looking for a lab working on hybrid AI.`,
				followUps: ["What has he written about it?", "What is Formal Concept Analysis?", "How can I contact him?"],
				link: { label: "Read the research notes", href: "#research" },
			},
			{
				id: "thesis",
				topic: "Master's thesis",
				keywords: KEYWORDS.thesis,
				answer: `His Master's thesis is « ${thesis.title} », supervised by ${thesis.supervisors.join(" and ")} at ENSPY, with the defence planned for ${thesis.defence}. ${thesis.summary} A 2-page preview is public, and the full proposal can be requested from the Research section.`,
				followUps: ["What is Formal Concept Analysis?", "What are his research interests?", "How can I contact him?"],
				link: { label: "See the thesis", href: "#thesis" },
			},
			{
				id: "xai",
				topic: "Explainable AI",
				keywords: KEYWORDS.xai,
				answer: `This is how he came into the field, and it stays part of the toolbox: SHAP for global structure, Anchors when a high-precision local rule is what a user needs, counterfactual search to answer "what would have had to change", and Formal Concept Analysis as a structural alternative to saliency. Reproducing Sangroya et al. (2019) is also what showed him the limit: an explanation produced after the fact does not make a system reliable, which is why his work now goes towards knowledge representation and reasoning. The research notes are the honest evidence.`,
				followUps: ["What projects use this?", "What articles has he written?", "What does he study?"],
				link: { label: "See the Explainable AI work", href: "#what-i-build" },
			},
			{
				id: "ai-engineering",
				topic: "AI engineering, RAG and agents",
				keywords: KEYWORDS.aiEngineering,
				answer: `He builds the serving side too. The lesson assistant is the reference project: a PDF parser for the official primary curriculum, Gemini embeddings, a PostgreSQL and pgvector store, and a generation agent behind a FastAPI service. The ERP assistant for DLEC goes further: read and write tools over an Axelor ERP, exposed through an MCP server, acting with each user's own rights and asking for confirmation before any write. The WhatsApp agent is the lighter counterpart — two chained models, a memory and a live search tool, reachable from a phone.`,
				followUps: ["Tell me about Kola", "What technologies does he use?", "What is he writing about?"],
				link: { label: "Open the projects", href: "#projects" },
			},
			{
				id: "articles",
				topic: "Articles and writing",
				keywords: KEYWORDS.articles,
				answer: `${getArticles(locale).length} pieces, kept as a technical notebook rather than a blog: the NLP write-up published on the IREX blog, and slide decks documenting real experiments — Anchors reproduced and stress-tested on an image, a paper on FCA-based explanations reproduced end to end with its gaps flagged, a broad map of interpretability leading into Formal Concept Analysis, and a mechanism-by-mechanism reading of FCA-based classifiers.`,
				followUps: ["What are his research interests?", "Where can I find his GitHub?", "What has he built?"],
				link: { label: "Read the articles", href: "#research" },
			},
			{
				id: "experience",
				topic: "Experience",
				keywords: KEYWORDS.experience,
				answer: `Two roles so far: ${experience
					.map((role) => `${role.position} at ${role.organisation} (${role.start}–${role.end})`)
					.join(", and ")}. ${experience[0]?.description ?? ""} Both are written up in full in the Experience section.`,
				followUps: ["What projects has he worked on?", "What certifications does he hold?", "How can I contact him?"],
				link: { label: "See the experience", href: "#experience" },
			},
			{
				id: "credentials",
				topic: "Certifications and achievements",
				keywords: KEYWORDS.credentials,
				answer: `Two DataCamp certifications — AI Engineer for Data Scientists Associate and AI Fundamentals — a Data Community Africa scholarship, and participation in the national phase of the Coupe d'Afrique des Nations en Science des Données (DataTour 2025). Below them, ${getBadges(locale).length} course and learning-path badges from Microsoft Learn, IBM SkillsBuild and Cisco, each opening its certificate. The projects and the articles carry more weight than any of this, and the layout says so.`,
				followUps: ["What is his academic background?", "What has he built?", "Where is he going next?"],
				link: { label: "See the credentials", href: "#credentials" },
			},
			{
				id: "beyond",
				topic: "Beyond the code",
				keywords: KEYWORDS.beyond,
				answer: `Off the clock, the site has a second space, Beyond the code, written as a notebook in two chapters. ${getChapters(locale)
					.map((chapter) => `${chapter.name} — ${chapter.tagline}: ${chapter.sections.map((section) => section.label.toLowerCase()).join(", ")}`)
					.join(". ")}. The chess ratings come live from chess.com, and the texts show in English when a translation exists, otherwise in French.`,
				followUps: ["What are his research interests?", "What has he built?", "How can I contact him?"],
				link: { label: "Open Beyond the code", href: localize(locale, "/beyond") },
			},
			{
				id: "github",
				topic: "GitHub",
				keywords: KEYWORDS.github,
				answer: `His code lives at github.com/mentalist011101 — project repositories, experiments and the notebooks behind the articles.`,
				followUps: ["What are his best projects?", "How can I contact him?", "Is his CV available?"],
				link: { label: "Open GitHub", href: profile.github },
			},
			{
				id: "contact",
				topic: "Contact",
				keywords: KEYWORDS.contact,
				answer: `Email is the most reliable route, and LinkedIn works too. He is open to research internships, Master's programmes and AI engineering opportunities — the Contact section at the bottom has every link in one place.`,
				followUps: ["Is his CV available?", "Where is he based?", "What is he looking for?"],
				link: { label: "Go to contact", href: "#contact" },
			},
			{
				id: "cv",
				topic: "CV",
				keywords: KEYWORDS.cv,
				answer: `The CV is downloadable from the hero section and from the footer, as a PDF.`,
				followUps: ["What is his academic background?", "What experience does he have?", "How can I contact him?"],
				link: { label: "Download the CV", href: profile.cv },
			},
			{
				id: "location",
				topic: "Location",
				keywords: KEYWORDS.location,
				answer: `${profile.location}. He studies at ${profile.schoolShort}, ${profile.university}, and is looking to continue his studies abroad at Master's level.`,
				followUps: ["What is he looking for?", "What does he study?", "How can I contact him?"],
			},
			{
				id: "next",
				topic: "What comes next",
				keywords: KEYWORDS.next,
				answer: `He is finishing Master 2 at ENSPY, with the dissertation defence scheduled for August 2027, and looking abroad for the next step: a research-oriented programme in hybrid AI — knowledge representation and reasoning alongside learned models — through Eiffel, Erasmus and similar routes, then a doctorate. The aim after that is R&D in hybrid AI.`,
				followUps: ["What is he researching?", "What is his academic background?", "How can I contact him?"],
			},
			{
				id: "meta",
				topic: "How this assistant works",
				keywords: KEYWORDS.meta,
				answer: `No API call, no language model — this runs entirely in your browser. Your question is normalised, tokenised and scored against a small local knowledge base built from the same data that renders the page. The engine sits behind a one-function interface, so swapping it for a retrieval-augmented model later changes one file and no components. The site itself is Next.js, TypeScript and Tailwind, statically rendered.`,
				followUps: ["What technologies does he use?", "What has he built?", "Where can I find his GitHub?"],
			},
		],
		suggestedQuestions: [
			"Who is Luciano?",
			"What are his research interests?",
			"What has he built?",
			"What does he study?",
			"How does this assistant work?",
			"What are his hobbies?",
		],
		fallbackAnswer:
			"I only know what is on this page, and that question is outside it. Try asking about his background, his projects, his research interests, his articles, or how to reach him.",
		smallTalk: [
			{
				triggers: ["hello", "hi", "hey", "bonjour", "salut", "hola", "greetings"],
				answer: "Hello. Ask me anything about Luciano's background, his projects or his research — I answer from this page only.",
			},
			{
				triggers: ["thanks", "thank", "merci", "cheers"],
				answer: "Any time. There is more in the projects and research sections if you want the detail.",
			},
			{
				triggers: ["bye", "goodbye", "later", "au revoir"],
				answer: "Thanks for reading. The contact section at the bottom has every way to reach him.",
			},
		],
	};
}

function french(): Knowledge {
	const locale = "fr";
	const profile = getProfile(locale);
	const education = getEducation(locale);
	const projects = getProjects(locale);
	const skillDomains = getSkillDomains(locale);
	const thesis = getThesis(locale);
	const experience = getExperience(locale);
	const currentDegree = education[0];

	return {
		knowledgeBase: [
			{
				id: "identity",
				topic: "Qui est Luciano",
				keywords: KEYWORDS.identity,
				answer: `${profile.fullName} — ${profile.title}, basé à ${profile.location}. ${profile.positioning} Son travail est passé de l'analyse de données au machine learning, puis aux deux choses qui l'occupent le plus aujourd'hui : représenter les connaissances pour que les réponses d'un système puissent être vérifiées, et construire les systèmes qui servent ces réponses.`,
				followUps: ["Qu'est-ce qu'il étudie ?", "Quels sont ses sujets de recherche ?", "Qu'a-t-il construit ?"],
			},
			{
				id: "studies",
				topic: "Parcours académique",
				keywords: KEYWORDS.studies,
				answer: `Il est en ${currentDegree?.degree ?? "Master"} à l'${profile.school}, ${profile.university}, dans la filière ${currentDegree?.field ?? "Data Science"}. Il a terminé le Master 1 premier de sa promotion — MGP de 3,59/4,0, moyenne de 16,58/20, 60/60 crédits — et il était premier sur 17 en dernière année de Licence, avec la mention Très Bien les deux fois. Tout le parcours est dans la section Parcours académique.`,
				followUps: ["Sur quoi porte sa recherche ?", "Quelles certifications a-t-il ?", "Quelle est la suite pour lui ?"],
				link: { label: "Voir le parcours académique", href: "#journey" },
			},
			{
				id: "skills",
				topic: "Compétences et technologies",
				keywords: KEYWORDS.skills,
				answer: `Il travaille dans ${skillDomains.length} domaines : ${skillDomains.map((domain) => domain.name).join(", ")}. Au quotidien, cela veut dire ${skillDomains
					.flatMap((domain) => domain.skills)
					.slice(0, 8)
					.join(", ")} — et l'ingénierie autour : Python, TypeScript, Docker, PostgreSQL, Git.`,
				followUps: ["Quels projets le prouvent ?", "Qu'utilise-t-il pour l'explicabilité ?", "Fait-il de l'ingénierie IA ?"],
				link: { label: "Voir ce qu'il construit", href: "#what-i-build" },
			},
			{
				id: "projects",
				topic: "Projets",
				keywords: KEYWORDS.projects,
				answer: `${projects.length} projets choisis, chacun rédigé sous la forme problème → approche → résultat : ${projects
					.map((project) => project.title)
					.join(", ")}. Le plus proche de ses sujets de recherche est ${projects[0]?.title ?? "le projet mis en avant"} — ${projects[0]?.tagline.toLowerCase() ?? ""}.`,
				followUps: ["Parle-moi de l'IA explicable", "Travaille-t-il avec des LLM ?", "Où trouver son GitHub ?"],
				link: { label: "Ouvrir les projets", href: "#projects" },
			},
			{
				id: "research",
				topic: "Sujets de recherche",
				keywords: KEYWORDS.research,
				answer: `La représentation des connaissances et le raisonnement automatisé, appliqués aux systèmes construits sur des modèles de langage. L'explicabilité a été la porte d'entrée — les méthodes d'attribution, Anchors, puis l'analyse formelle de concepts — et la reproduction de Sangroya et al. (2019) est le moment où ces lectures sont devenues un travail personnel. La question ouverte qu'il poursuit : comment ancrer une réponse dans des connaissances explicites plutôt que l'expliquer après coup, dans les domaines où une mauvaise réponse a un coût. Il cherche un laboratoire qui travaille sur l'IA hybride.`,
				followUps: ["Qu'a-t-il écrit sur le sujet ?", "Qu'est-ce que l'analyse formelle de concepts ?", "Comment le contacter ?"],
				link: { label: "Lire les notes de recherche", href: "#research" },
			},
			{
				id: "thesis",
				topic: "Mémoire de Master",
				keywords: KEYWORDS.thesis,
				answer: `Son mémoire de Master s'intitule « ${thesis.title} », sous la direction de ${thesis.supervisors.join(" et ")} à l'ENSPY, avec une soutenance prévue en ${thesis.defence}. ${thesis.summary} Un aperçu de 2 pages est public, et le projet complet peut être demandé depuis la section Recherche.`,
				followUps: ["Qu'est-ce que l'analyse formelle de concepts ?", "Quels sont ses sujets de recherche ?", "Comment le contacter ?"],
				link: { label: "Voir le mémoire", href: "#thesis" },
			},
			{
				id: "xai",
				topic: "IA explicable",
				keywords: KEYWORDS.xai,
				answer: `C'est par là qu'il est entré dans le domaine, et cela reste dans sa boîte à outils : SHAP pour la structure globale, Anchors quand une règle locale très précise est ce dont l'utilisateur a besoin, la recherche de contrefactuels pour répondre à « qu'aurait-il fallu changer », et l'analyse formelle de concepts comme alternative structurelle aux cartes de saillance. Reproduire Sangroya et al. (2019) lui a aussi montré la limite : une explication produite après coup ne rend pas un système fiable, et c'est pourquoi son travail va maintenant vers la représentation des connaissances et le raisonnement. Les notes de recherche en sont la preuve honnête.`,
				followUps: ["Quels projets s'en servent ?", "Quels articles a-t-il écrits ?", "Qu'est-ce qu'il étudie ?"],
				link: { label: "Voir le travail en IA explicable", href: "#what-i-build" },
			},
			{
				id: "ai-engineering",
				topic: "Ingénierie IA, RAG et agents",
				keywords: KEYWORDS.aiEngineering,
				answer: `Il construit aussi la partie qui sert les modèles. L'assistant de préparation de leçons est le projet de référence : un analyseur de PDF pour le programme officiel du primaire, des embeddings Gemini, une base PostgreSQL et pgvector, et un agent de génération derrière un service FastAPI. L'assistant ERP pour DLEC va plus loin : des outils de lecture et d'écriture sur un ERP Axelor, exposés par un serveur MCP, qui agissent avec les droits de chaque utilisateur et demandent confirmation avant toute écriture. L'agent WhatsApp en est la version légère — deux modèles enchaînés, une mémoire et un outil de recherche en direct, joignables depuis un téléphone.`,
				followUps: ["Parle-moi de Kola", "Quelles technologies utilise-t-il ?", "Sur quoi écrit-il ?"],
				link: { label: "Ouvrir les projets", href: "#projects" },
			},
			{
				id: "articles",
				topic: "Articles et écrits",
				keywords: KEYWORDS.articles,
				answer: `${getArticles(locale).length} textes, tenus comme un carnet technique plutôt qu'un blog : l'article sur le NLP publié sur le blog d'IREX, et des présentations qui documentent de vraies expériences — Anchors reproduit et mis à l'épreuve sur une image, un article sur les explications par l'AFC reproduit de bout en bout avec ses manques signalés, une large carte de l'interprétabilité qui mène à l'analyse formelle de concepts, et une lecture mécanisme par mécanisme des classifieurs fondés sur l'AFC.`,
				followUps: ["Quels sont ses sujets de recherche ?", "Où trouver son GitHub ?", "Qu'a-t-il construit ?"],
				link: { label: "Lire les articles", href: "#research" },
			},
			{
				id: "experience",
				topic: "Expérience",
				keywords: KEYWORDS.experience,
				answer: `Deux postes jusqu'ici : ${experience
					.map((role) => `${role.position} chez ${role.organisation} (${role.start} – ${role.end})`)
					.join(", et ")}. ${experience[0]?.description ?? ""} Les deux sont décrits en détail dans la section Expérience.`,
				followUps: ["Sur quels projets a-t-il travaillé ?", "Quelles certifications a-t-il ?", "Comment le contacter ?"],
				link: { label: "Voir l'expérience", href: "#experience" },
			},
			{
				id: "credentials",
				topic: "Certifications et distinctions",
				keywords: KEYWORDS.credentials,
				answer: `Deux certifications DataCamp — AI Engineer for Data Scientists Associate et AI Fundamentals —, une bourse de Data Community Africa, et une participation à la phase nationale de la Coupe d'Afrique des Nations en Science des Données (DataTour 2025). En dessous, ${getBadges(locale).length} badges de cours et de parcours de Microsoft Learn, IBM SkillsBuild et Cisco, chacun avec son certificat. Les projets et les articles pèsent plus lourd que tout cela, et la mise en page le dit.`,
				followUps: ["Quel est son parcours académique ?", "Qu'a-t-il construit ?", "Quelle est la suite pour lui ?"],
				link: { label: "Voir les certifications", href: "#credentials" },
			},
			{
				id: "beyond",
				topic: "Au-delà du code",
				keywords: KEYWORDS.beyond,
				answer: `En dehors du travail, le site a un second espace, Au-delà du code, écrit comme un carnet en deux chapitres. ${getChapters(locale)
					.map((chapter) => `${chapter.name} — ${chapter.tagline} : ${chapter.sections.map((section) => section.label.toLowerCase()).join(", ")}`)
					.join(". ")}. Les classements d'échecs viennent en direct de chess.com, et les textes s'affichent en français quand une traduction existe, sinon dans leur langue d'origine.`,
				followUps: ["Quels sont ses sujets de recherche ?", "Qu'a-t-il construit ?", "Comment le contacter ?"],
				link: { label: "Ouvrir Au-delà du code", href: localize(locale, "/beyond") },
			},
			{
				id: "github",
				topic: "GitHub",
				keywords: KEYWORDS.github,
				answer: `Son code se trouve sur github.com/mentalist011101 — les dépôts des projets, des expériences et les notebooks derrière les articles.`,
				followUps: ["Quels sont ses meilleurs projets ?", "Comment le contacter ?", "Son CV est-il disponible ?"],
				link: { label: "Ouvrir GitHub", href: profile.github },
			},
			{
				id: "contact",
				topic: "Contact",
				keywords: KEYWORDS.contact,
				answer: `L'e-mail est le moyen le plus sûr, et LinkedIn fonctionne aussi. Il est ouvert aux stages de recherche, aux programmes de Master et aux missions d'ingénierie IA — la section Contact, en bas de page, réunit tous les liens.`,
				followUps: ["Son CV est-il disponible ?", "Où est-il basé ?", "Que cherche-t-il ?"],
				link: { label: "Aller au contact", href: "#contact" },
			},
			{
				id: "cv",
				topic: "CV",
				keywords: KEYWORDS.cv,
				answer: `Le CV se télécharge en PDF depuis le haut de la page et depuis le pied de page.`,
				followUps: ["Quel est son parcours académique ?", "Quelle expérience a-t-il ?", "Comment le contacter ?"],
				link: { label: "Télécharger le CV", href: profile.cv },
			},
			{
				id: "location",
				topic: "Localisation",
				keywords: KEYWORDS.location,
				answer: `${profile.location}. Il étudie à l'${profile.schoolShort}, ${profile.university}, et cherche à poursuivre ses études à l'étranger au niveau Master.`,
				followUps: ["Que cherche-t-il ?", "Qu'est-ce qu'il étudie ?", "Comment le contacter ?"],
			},
			{
				id: "next",
				topic: "La suite",
				keywords: KEYWORDS.next,
				answer: `Il termine son Master 2 à l'ENSPY, avec une soutenance de mémoire prévue en août 2027, et cherche la prochaine étape à l'étranger : un programme orienté recherche en IA hybride — représentation des connaissances et raisonnement aux côtés de modèles appris — par Eiffel, Erasmus et des voies similaires, puis un doctorat. L'objectif ensuite : la R&D en IA hybride.`,
				followUps: ["Sur quoi porte sa recherche ?", "Quel est son parcours académique ?", "Comment le contacter ?"],
			},
			{
				id: "meta",
				topic: "Comment fonctionne cet assistant",
				keywords: KEYWORDS.meta,
				answer: `Aucun appel d'API, aucun modèle de langage — tout tourne dans votre navigateur. Votre question est normalisée, découpée en mots et comparée à une petite base de connaissances locale, construite à partir des mêmes données que la page. Le moteur se trouve derrière une interface d'une seule fonction : le remplacer plus tard par un modèle à génération augmentée par recherche ne change qu'un fichier, aucun composant. Le site lui-même est en Next.js, TypeScript et Tailwind, rendu statiquement.`,
				followUps: ["Quelles technologies utilise-t-il ?", "Qu'a-t-il construit ?", "Où trouver son GitHub ?"],
			},
		],
		suggestedQuestions: [
			"Qui est Luciano ?",
			"Quels sont ses sujets de recherche ?",
			"Qu'a-t-il construit ?",
			"Qu'est-ce qu'il étudie ?",
			"Comment fonctionne cet assistant ?",
			"Quels sont ses loisirs ?",
		],
		fallbackAnswer:
			"Je ne connais que ce qui est sur cette page, et cette question en sort. Essayez de demander son parcours, ses projets, ses sujets de recherche, ses articles, ou comment le joindre.",
		smallTalk: [
			{
				triggers: ["hello", "hi", "hey", "bonjour", "salut", "hola", "coucou", "bonsoir"],
				answer: "Bonjour. Demandez-moi ce que vous voulez sur le parcours de Luciano, ses projets ou sa recherche — je réponds uniquement à partir de cette page.",
			},
			{
				triggers: ["thanks", "thank", "merci", "cheers"],
				answer: "Avec plaisir. Les sections Projets et Recherche donnent tous les détails.",
			},
			{
				triggers: ["bye", "goodbye", "later", "revoir", "ciao"],
				answer: "Merci de votre lecture. La section Contact, en bas de page, donne tous les moyens de le joindre.",
			},
		],
	};
}
