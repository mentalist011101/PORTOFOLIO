import type { ChatEngine, ChatReply } from "@/lib/chatbot";
import type { Locale } from "@/i18n/config";

/**
 * Same contract as the local engine, routed through /api/chat so a Hugging Face
 * model can rephrase the grounded answer server-side. Any failure — no
 * token configured, network error, malformed response — falls back to the
 * local engine so the assistant never appears broken.
 *
 * The local engine (and the whole knowledge base it is built from) is only
 * downloaded when that fallback is needed: it stays out of the page's bundle.
 */
export function createRemoteEngine(locale: Locale): ChatEngine {
	const fallback: ChatEngine = async (question, history) => {
		const { getLocalEngine } = await import("@/lib/chatbot");
		return getLocalEngine(locale)(question, history);
	};

	return async (question, history) => {
		try {
			const response = await fetch("/api/chat", {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({ question, locale }),
			});

			if (!response.ok) {
				return fallback(question, history);
			}

			const reply: unknown = await response.json();
			return isChatReply(reply) ? reply : fallback(question, history);
		} catch {
			return fallback(question, history);
		}
	};
}

function isChatReply(value: unknown): value is ChatReply {
	if (typeof value !== "object" || value === null) {
		return false;
	}

	const candidate = value as Partial<ChatReply>;
	return typeof candidate.text === "string" && Array.isArray(candidate.followUps) && typeof candidate.confidence === "number";
}
