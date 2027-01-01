import type { Project } from "@/types";

/**
 * Projets réels : titres, technologies et captures viennent de tes propres
 * travaux. L'assistant juridique ouvre la liste parce que le dossier s'ouvre
 * sur lui — il est décrit à son état réel, corpus en cours, rien d'indexé.
 */
export const projects: readonly Project[] = [
	{
		id: "legal-assistant",
		demo: false,
		featured: true,
		title: "Legal assistant",
		tagline: "Building the corpus first, because a legal answer that cannot be traced is worthless",
		summary:
			"A retrieval assistant for legal resources, currently at the stage that decides whether the rest is worth building: assembling and structuring the corpus it would have to answer from.",
		problem:
			"Law is where a fluent, unsourced answer does the most damage — the reader cannot tell a real citation from an invented one, and the cost of getting it wrong falls on someone who came for help. An assistant worth building here has to answer from a known corpus, and that corpus does not exist in a usable form.",
		approach:
			"Collecting and structuring the sources first: the texts, their hierarchy, and the metadata needed to cite them precisely. Vector indexing and the generation layer come after that, on top of a corpus whose shape is already known — not the other way round.",
		result:
			"Corpus collection and structuring is the current work; indexing and generation are not built yet. It is listed here as what it is — the early-stage project that motivates the research direction, not a shipped system.",
		category: "AI Agents",
		status: "in-progress",
		period: "2025 — present",
		technologies: ["Python", "Embeddings", "FAISS", "RAG", "LLM"],
	},
	{
		id: "lesson-assistant",
		demo: false,
		featured: true,
		title: "Lesson planning assistant",
		tagline: "An agent grounded in the official primary-school curriculum",
		summary:
			"A retrieval-augmented assistant that helps Cameroonian primary school teachers write their lesson sheets, anchored on the official curriculum and open pedagogical resources rather than on a model's general knowledge.",
		problem:
			"I taught CM1–CM2 myself for a year before this. Every lesson sheet gets written by hand, following a strict APC template, while the reference material — curriculum, canevas, protocols — is scattered across PDFs nobody can search. A general-purpose chatbot produces sheets that look right and cite nothing.",
		approach:
			"A PDF parser that reliably extracts the header metadata of real lesson sheets (competence, domain, discipline, title, OPR, OPO) and keeps the step table as raw text, Gemini embeddings, and a PostgreSQL + pgvector store. Ingestion runs end to end: parse, upsert disciplines and units, vectorise in batches, store. Generation sits behind a FastAPI service with a LangGraph agent.",
		result:
			"The parser is validated on a real document and the ingestion pipeline runs end to end; the generation agent and the FastAPI layer are the current work. The UI prototype already walks a teacher from class and discipline down to a titled, timed lesson.",
		category: "AI Agents",
		status: "in-progress",
		period: "2026 — present",
		technologies: ["Python", "PostgreSQL", "pgvector", "Gemini embeddings", "FastAPI", "LangGraph", "Streamlit"],
		image: "/images/project-lesson-assistant.jpeg",
		githubUrl: "https://github.com/mentalist011101/edu-lesson-ai",
	},
	{
		id: "echolens",
		demo: false,
		featured: true,
		title: "EchoLens",
		tagline: "One audio signal, read four ways: speech, emotion, sound events, speaker",
		summary:
			"A web platform that takes an uploaded file or a live microphone, computes the time-frequency representations of the signal, and extracts the transcription, the speaker's emotion, the sound events and the speaker's identity. Master 2 team project, defended on 9 December 2026; I was the technical lead.",
		problem:
			"Each of these tasks usually lives in its own notebook, with its own preprocessing and its own idea of what a confident prediction is. Put side by side in one product, they have to share an audio pipeline, answer in near real time on a CPU, and say how much their probabilities can be trusted.",
		approach:
			"A pure computation core (audio, features, models) shared by the Kaggle training scripts and a Flask API, so training and serving cannot drift apart. Two model families per task: CRNNs on 64-band log-Mel for the real-time profile, heads on a frozen Whisper encoder for the quality profile, every model calibrated by temperature scaling. faster-whisper for transcription. A React and TypeScript front end, a WebSocket stream that analyses the last two seconds every half-second, JSON, CSV and PDF exports, and a Docker image that runs with no GPU.",
		result:
			"Delivered and defended. On held-out data, macro F1 of 0.75 for emotion (six classes, CREMA-D and RAVDESS) and 0.83 for sound events (ESC-50, five folds), with calibration error reduced on every model. The weights are published on Hugging Face at pinned revisions.",
		category: "Machine Learning",
		status: "shipped",
		period: "2026",
		technologies: ["Python", "PyTorch", "Whisper", "faster-whisper", "Flask", "WebSocket", "React", "TypeScript", "Docker"],
		githubUrl: "https://github.com/mentalist011101/TP_SIGNAL_DS",
	},
	{
		id: "dlec-erp-assistant",
		demo: false,
		featured: true,
		title: "ERP assistant for DLEC",
		tagline: "An ERP deployed by script, then made usable by asking it questions",
		summary:
			"An Axelor ERP for DLEC, a retail business, installed and configured end to end by script; an assistant that runs it in natural language through MCP tools; and a showcase website fed by the ERP's own catalogue.",
		problem:
			"An ERP only pays off once the shop staff actually use it, and its screens are built for accountants, not for a salesperson asking how many bikes are left. Configured by hand, it also cannot be rebuilt the day the server has to change.",
		approach:
			"Axelor Open Suite and PostgreSQL in Docker, with numbered scripts that install the apps, load the reference data, the company, the initial stock and the SYSCOHADA chart of accounts, plus backup, restore and an HTTPS production setup. The assistant is a set of read and write tools over Axelor's REST API, exposed through an MCP server and a FastAPI chat app: it acts with the connected user's own Axelor session and rights, hides purchase prices and margins from the roles that must not see them, asks for confirmation before any write, and supports two-factor login. The public site is generated from a catalogue exported through a whitelist of fields, and takes orders through WhatsApp.",
		result:
			"The ERP installs on an empty database by script, following a written procedure. The assistant answers stock, sales and unpaid-invoice questions and runs a sale from quote to payment, tested end to end through the API. The showcase site is online; its redesign is under review.",
		category: "AI Agents",
		status: "in-progress",
		period: "2026",
		technologies: ["Axelor", "PostgreSQL", "Docker", "Python", "MCP", "FastAPI", "React", "TypeScript"],
		githubUrl: "https://github.com/mentalist011101/AxelorERP",
		demoUrl: "https://dlec-site-vitrine.vercel.app",
	},
	{
		id: "vidp-edge",
		demo: false,
		featured: true,
		title: "VidP-Edge",
		tagline: "A video pipeline that stays useful when the network does not",
		summary:
			"An adaptive video pipeline between two resource-limited Edge nodes and a Cloud. Each Edge detects the language, writes subtitles and encodes 360p and 480p on site, keeps the original, and sends only what is useful. Group project for the Cloud Computing course, which I lead.",
		problem:
			"Shipping every raw video to the Cloud assumes a fast, reliable link. Over a throttled or broken WAN, a naive pipeline either loses data or stalls, and nobody can say afterwards which of the two happened.",
		approach:
			"Eleven architecture debates settled and logged before any code, each with the options set aside and why. Edge services for ingestion, transcoding, transcription with faster-whisper and a disk buffer; a FastAPI and PostgreSQL Cloud that deduplicates replayed uploads and builds the HLS playlists; a WAN throttled with tc and protected by mTLS; Prometheus, Grafana and eBPF on a separate path. Risky assumptions are tested in spikes first, and I review and merge every pull request.",
		result:
			"Design phase closed and documented; implementation in progress, sprint by sprint. The target is measurable: a two-minute outage with zero loss, three processing modes, and a full redeployment from a blank machine in minutes.",
		category: "Cloud & Edge",
		status: "in-progress",
		period: "2026 — present",
		technologies: ["Python", "FastAPI", "PostgreSQL", "ffmpeg", "HLS", "faster-whisper", "Docker", "Prometheus", "eBPF"],
		githubUrl: "https://github.com/mentalist011101/vidp-edge",
	},
	{
		id: "whatsapp-agent",
		demo: false,
		featured: true,
		title: "WhatsApp research agent",
		tagline: "Two chained agents, a memory and a search tool, reachable from a phone",
		summary:
			"An automation experiment: a WhatsApp conversation routed through two chained LLM agents, one holding the conversation memory, the other equipped with a live web-search tool.",
		problem:
			"Most assistants live behind a web app nobody opens twice. The interface people here actually use all day is WhatsApp — and a single model with no memory and no access to current information cannot hold a useful conversation there.",
		approach:
			"An n8n workflow triggered by incoming WhatsApp messages. The first agent runs on Groq with a conversational memory node; the second runs on Google Gemini and can call a SerpApi Google search when the question needs facts the model does not hold. The reply goes back through the same channel.",
		result:
			"A working end-to-end loop from message to grounded answer, and a concrete lesson on where the orchestration breaks: model fallbacks and tool timeouts matter more than prompt wording.",
		category: "AI Agents",
		status: "shipped",
		period: "2026",
		technologies: ["n8n", "Groq", "Google Gemini", "SerpApi", "WhatsApp API"],
		image: "/images/project-whatsapp-agent.jpeg",
		githubUrl: "https://github.com/mentalist011101",
	},
	{
		id: "autoremplir",
		demo: false,
		featured: true,
		title: "AutoRemplir",
		tagline: "Filling forms from a profile, on the rule that an empty field beats a wrong one",
		summary:
			"A Chrome extension that fills application forms, administrative sign-ups and Google Forms from a profile kept only in the browser. It never submits anything: the user checks and sends. Built for my own applications, currently at version 0.4.",
		problem:
			"Every application asks for the same name, date of birth, school and motivation paragraph, in a different layout each time. Browser autofill only knows a handful of fields, and a tool that guesses wrong is worse than none: it puts your details in the emergency-contact box, or ticks a box you never read.",
		approach:
			"For each field, the extension reads the text that describes it (label, ARIA attributes, placeholder, the Google Forms question title), normalises it and matches it against French and English keywords. Guards refuse what it should not touch: fields about another person, open questions, honeypot fields, and any value the profile does not hold. Radio buttons, checkboxes and dropdowns are chosen through known synonyms and verified after selection. Several profiles, reusable long answers inserted from the context menu, and suggestions learned from what the user types themselves, which are proposed and never saved without approval. Data stays in chrome.storage.local; nothing goes to a server.",
		result:
			"A working Manifest V3 extension with a test suite that fills local test pages in headless Chrome and checks every field against its expected value, run on each push by GitHub Actions. Known limits are written down: grids, linear scales, file questions and forms embedded from another site are left alone.",
		category: "Automation",
		status: "in-progress",
		period: "2026 — present",
		technologies: ["JavaScript", "Chrome Extensions (Manifest V3)", "chrome.storage", "Puppeteer", "GitHub Actions"],
		githubUrl: "https://github.com/mentalist011101/autoremplir",
	},
	{
		id: "ecommerce-bigquery",
		demo: false,
		featured: true,
		title: "E-commerce data warehouse",
		tagline: "Dimensional modelling under BigQuery Sandbox constraints",
		summary:
			"A small analytical warehouse built from public e-commerce data: dimensional modelling, BigQuery optimisation, and an exploratory sales analysis published in Looker Studio.",
		problem:
			"Raw order events answer no business question on their own, and a naive query over a large sales table is both slow and expensive. The Sandbox tier makes that explicit — no billing, hard quotas, so the layout of the table is the only lever left.",
		approach:
			"Applied dimensional modelling to public e-commerce data, then optimised for the engine: a clustered fact table so the recurring filters — date, product, user — scan only what they need, everything within what the Sandbox mode allows. The analysis is written in SQL and published as a Looker Studio report rather than kept in a notebook only I could run.",
		result:
			"A warehouse whose scanned bytes stay proportional to the question asked, and a sales report anyone can open and filter without touching the SQL.",
		category: "Data Science",
		status: "shipped",
		period: "2025",
		technologies: ["BigQuery", "SQL", "Looker Studio", "Dimensional modelling", "Clustering"],
		image: "/images/project-ecommerce-bigquery.jpeg",
		githubUrl:
			"https://github.com/mentalist011101/Conception-et-optimisation-d-un-data-warehouse-analytique-e-commerce-sur-BigQuery-Sandbox-",
	},
	{
		id: "lake-monoun",
		demo: false,
		featured: false,
		title: "Lake Monoun",
		tagline: "Looking for the weather that preceded a limnic eruption, and finding none",
		summary:
			"Forty-two years of daily weather over Lake Monoun (1983–2024) mined for the conditions that preceded the gas eruption of 15 August 1984: association rules with FP-Growth first, then gradual patterns with GRAANK.",
		problem:
			"The 1984 eruption is often linked to a convective overturn triggered by the weather. If that holds, a combination of extreme conditions should show up just before it — and its recurrence under a warming climate would be worth measuring.",
		approach:
			"Daily NASA POWER reanalysis (rainfall, minimum and maximum temperature, wind, surface pressure) turned into transactions of discretised items, with the thresholds checked against climatological percentiles. FP-Growth in Weka at several support levels, rules filtered for redundancy and for confidence above the consequent's own support, then a pre-eruption window and trend tests over the period. Three hypotheses written before the results. GRAANK then reads the same series without cutting it into items, as gradual patterns of the form “the more X, the less Y”.",
		result:
			"All three hypotheses rejected. No rule links two extremes, since each extreme belongs to its own season; no extreme item appears in the seven days before the eruption; and the candidate signature turns out to be an ordinary monsoon pattern, which becomes significantly rarer over the period. A clear negative result, written up in full.",
		category: "Data Science",
		status: "research",
		period: "2026",
		technologies: ["Python", "pandas", "Weka", "FP-Growth", "GRAANK", "NASA POWER", "LaTeX"],
		githubUrl: "https://github.com/mentalist011101/monoun-limnic-eruption-mining",
	},
	{
		id: "electricity-forecast-uk",
		demo: false,
		featured: false,
		title: "UK electricity demand",
		tagline: "Separating what repeats from what is left to explain",
		summary:
			"A time series study of electricity consumption in Great Britain: decomposing six years of half-hourly demand, then reading the residuals for what the seasonal model does not capture.",
		problem:
			"A demand series that swings by thousands of megawatts every single day tells you nothing by eye. Fitting a forecaster before understanding that structure is how people end up modelling a calendar and calling it a prediction.",
		approach:
			"Seasonal decomposition of the 2015–2021 series, then systematic analysis of the residuals — variance changes, isolated spikes, regime shifts — to decide what belongs in a forecasting model and what is a measurement artefact.",
		result:
			"A clean separation of the periodic component from the residual, and a shortlist of anomalies worth investigating before any forecasting model is fitted to the series.",
		category: "Data Science",
		status: "shipped",
		period: "2025",
		technologies: ["Python", "pandas", "statsmodels", "matplotlib", "Google Colab"],
		image: "/images/project-time-series.jpeg",
		githubUrl: "https://github.com/mentalist011101/electricity-forecast-uk",
	},
	{
		id: "healthtech-assistant",
		demo: false,
		featured: false,
		title: "HealthTech Assistant",
		tagline: "A bilingual conversational assistant, built in a 48-hour hackathon",
		summary:
			"A team build for the AI Innovation Hackathon: a conversational assistant that helps patients access and actually understand their health information, with bilingual voice synthesis so an answer can be heard as well as read.",
		problem:
			"Health information is written for clinicians, not patients, and language is its own barrier — in a bilingual setting, a patient who cannot make sense of a diagnosis in one language often cannot in the other either.",
		approach:
			"A LangChain-orchestrated LLM pipeline behind a FastAPI backend, a React/TypeScript front end, and Hugging Face models for bilingual text-to-speech.",
		result:
			"Shipped within the hackathon's timeframe as a team, with a working flow from a patient's question to a spoken, understandable answer.",
		category: "AI Agents",
		status: "shipped",
		period: "2025",
		technologies: ["LangChain", "Hugging Face", "FastAPI", "React", "TypeScript", "Text-to-speech"],
		githubUrl: "https://github.com/mentalist011101/Health-Tech-Team",
	},
];

export const featuredProjects = projects.filter((project) => project.featured);
