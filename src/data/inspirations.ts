import type { Inspiration } from "@/types";

// Une entrée = une chaîne de la télé. `youtube` : ce qui suit `v=` dans l'adresse de la vidéo.
export const inspirations: readonly Inspiration[] = [
	{
		id: "neural-network-3b1b",
		demo: false,
		kind: "video",
		youtube: "aircAruvnKk",
		title: "But what is a neural network?",
		by: "3Blue1Brown",
		topic: "ai",
		note: "As a former teacher, I value an explanation that shows before it computes. It is the standard I aim for.",
		lang: "en",
	},
	{
		id: "deep-learning-indaba",
		demo: false,
		kind: "link",
		url: "https://deeplearningindaba.com/",
		title: "Strengthening AI in Africa",
		by: "Deep Learning Indaba",
		topic: "ai",
		note: "The movement behind IndabaX Cameroon, several editions of which I attended: AI built in Africa.",
		lang: "en",
	},
	{
		id: "karpathy-lets-build-gpt",
		demo: false,
		kind: "video",
		youtube: "kCc8FmEb1nY",
		title: "Let's build GPT: from scratch, in code, spelled out.",
		by: "Andrej Karpathy",
		topic: "ai",
		note: "I build RAG systems and agents on top of LLMs; this video shows what actually sits under the hood.",
		lang: "en",
	},
];
