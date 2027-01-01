import { buildKnowledge } from "@/data/chatbot";
import type { Knowledge } from "@/data/chatbot";
import type { Locale } from "@/i18n/config";

export interface ChatTurn {
	readonly id: string;
	readonly role: "user" | "assistant";
	readonly text: string;
	readonly link?: { readonly label: string; readonly href: string };
	readonly followUps?: readonly string[];
}

export interface ChatReply {
	readonly text: string;
	readonly followUps: readonly string[];
	readonly link?: { readonly label: string; readonly href: string };
	readonly matchedTopic?: string;
	readonly confidence: number;
}

/**
 * The single seam between the interface and whatever answers the questions.
 * Swapping the local engine for an LLM, a RAG pipeline or an agent means
 * providing another implementation of this type — no component changes.
 */
export type ChatEngine = (question: string, history: readonly ChatTurn[]) => Promise<ChatReply>;

export function createLocalEngine({ knowledgeBase, suggestedQuestions, fallbackAnswer, smallTalk }: Knowledge): ChatEngine {
	const index = knowledgeBase.map((entry) => ({
		entry,
		keywords: new Set(entry.keywords.map(normalise)),
		haystack: normalise(`${entry.topic} ${entry.answer}`),
	}));

	return async (question) => {
		const tokens = tokenise(question);

		if (tokens.length === 0) {
			return { text: fallbackAnswer, followUps: [...suggestedQuestions].slice(0, 3), confidence: 0 };
		}

		const greeting = matchSmallTalk(smallTalk, tokens);
		if (greeting !== undefined) {
			return { text: greeting, followUps: [...suggestedQuestions].slice(0, 3), confidence: 1 };
		}

		let best: { readonly entry: Knowledge["knowledgeBase"][number]; readonly score: number } | undefined;

		for (const candidate of index) {
			let score = 0;

			for (const token of tokens) {
				if (candidate.keywords.has(token)) {
					score += 3;
					continue;
				}

				if (token.length >= 4 && hasPrefix(candidate.keywords, token)) {
					score += 1.6;
					continue;
				}

				if (token.length >= 4 && candidate.haystack.includes(token)) {
					score += 0.5;
				}
			}

			if (best === undefined || score > best.score) {
				best = { entry: candidate.entry, score };
			}
		}

		const threshold = 2.5;
		if (best === undefined || best.score < threshold) {
			return {
				text: fallbackAnswer,
				followUps: [...suggestedQuestions].slice(0, 3),
				confidence: best === undefined ? 0 : Math.min(best.score / threshold, 0.9),
			};
		}

		return {
			text: best.entry.answer,
			followUps: best.entry.followUps,
			link: best.entry.link,
			matchedTopic: best.entry.topic,
			confidence: Math.min(best.score / (threshold * 2), 1),
		};
	};
}

const engines = new Map<Locale, ChatEngine>();

/** Un moteur par langue, construit une seule fois. */
export function getLocalEngine(locale: Locale): ChatEngine {
	let engine = engines.get(locale);
	if (engine === undefined) {
		engine = createLocalEngine(buildKnowledge(locale));
		engines.set(locale, engine);
	}
	return engine;
}

const STOP_WORDS = new Set([
	"a", "an", "and", "are", "as", "at", "be", "but", "by", "can", "could", "did", "do", "does",
	"for", "from", "had", "has", "have", "he", "her", "him", "his", "i", "if", "in", "into", "is",
	"it", "its", "me", "my", "of", "on", "or", "our", "s", "so", "some", "tell", "than", "that",
	"the", "their", "them", "there", "these", "they", "this", "to", "us", "was", "we", "were",
	"will", "with", "would", "you", "your", "please", "give", "show", "about",
	// Français : les mots-outils, sans les interrogatifs qui servent de mots-clés (« qui », « où », « comment »).
	"au", "aux", "avec", "ce", "ces", "cet", "cette", "dans", "de", "des", "du", "elle", "en", "est", "et", "il", "je", "la", "le",
	"les", "leur", "lui", "ma", "me", "mes", "moi", "mon", "ne", "nous", "on", "par", "pas", "pour", "que", "quel", "quelle",
	"quelles", "quels", "qu", "sa", "se", "ses", "son", "sur", "ta", "te", "tes", "toi", "ton", "tu", "un", "une", "vos", "votre",
	"vous", "sont", "parle", "dis", "moi", "peux", "peut", "ete", "etre", "avoir", "fait", "quoi", "estce",
]);

function matchSmallTalk(smallTalk: Knowledge["smallTalk"], tokens: readonly string[]): string | undefined {
	if (tokens.length > 3) {
		return undefined;
	}

	return smallTalk.find((item) => tokens.some((token) => item.triggers.includes(token)))?.answer;
}

function hasPrefix(keywords: ReadonlySet<string>, token: string): boolean {
	for (const keyword of keywords) {
		if (keyword.startsWith(token) || token.startsWith(keyword)) {
			return true;
		}
	}

	return false;
}

function tokenise(value: string): readonly string[] {
	return normalise(value)
		.split(" ")
		.filter((token) => token.length > 1 && !STOP_WORDS.has(token));
}

function normalise(value: string): string {
	return value
		.toLowerCase()
		.normalize("NFD")
		.replace(/\p{M}/gu, "")
		.replace(/[^a-z0-9]+/g, " ")
		.trim();
}
