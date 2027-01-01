import type { Translations } from "@/i18n/overlay";
import type { Project } from "@/types";

type ProjectText = "title" | "tagline" | "summary" | "problem" | "approach" | "result" | "period";

/** Traduction française des projets de src/data/projects.ts, rangée par identifiant. */
export const projectsFr: Translations<Project, ProjectText> = {
	"legal-assistant": {
		title: "Assistant juridique",
		tagline: "Construire le corpus d'abord, parce qu'une réponse juridique qu'on ne peut pas retracer ne vaut rien",
		summary:
			"Un assistant de recherche documentaire pour des ressources juridiques, aujourd'hui à l'étape qui décide si le reste vaut la peine d'être construit : rassembler et structurer le corpus à partir duquel il devrait répondre.",
		problem:
			"Le droit est le domaine où une réponse fluide mais sans source fait le plus de dégâts — le lecteur ne peut pas distinguer une vraie citation d'une citation inventée, et le coût de l'erreur retombe sur quelqu'un qui venait chercher de l'aide. Un assistant digne de ce nom doit répondre à partir d'un corpus connu, et ce corpus n'existe pas sous une forme exploitable.",
		approach:
			"Collecter et structurer les sources d'abord : les textes, leur hiérarchie et les métadonnées nécessaires pour les citer précisément. L'indexation vectorielle et la couche de génération viennent ensuite, sur un corpus dont la forme est déjà connue — et pas l'inverse.",
		result:
			"La collecte et la structuration du corpus sont le travail en cours ; l'indexation et la génération ne sont pas encore construites. Le projet figure ici pour ce qu'il est — le projet à ses débuts qui motive la direction de recherche, pas un système livré.",
		period: "2025 — aujourd'hui",
	},
	"lesson-assistant": {
		title: "Assistant de préparation de leçons",
		tagline: "Un agent ancré dans le programme officiel du primaire",
		summary:
			"Un assistant à génération augmentée par recherche qui aide les enseignants du primaire camerounais à rédiger leurs fiches de leçon, ancré sur le programme officiel et des ressources pédagogiques ouvertes plutôt que sur les connaissances générales d'un modèle.",
		problem:
			"J'ai moi-même enseigné en CM1–CM2 pendant un an avant ce projet. Chaque fiche de leçon s'écrit à la main, selon un gabarit APC strict, alors que les documents de référence — programme, canevas, protocoles — sont dispersés dans des PDF où personne ne peut chercher. Un chatbot généraliste produit des fiches qui ont l'air justes et ne citent rien.",
		approach:
			"Un analyseur de PDF qui extrait de façon fiable les métadonnées d'en-tête de vraies fiches de leçon (compétence, domaine, discipline, titre, OPR, OPO) et garde le tableau des étapes en texte brut, des embeddings Gemini et une base PostgreSQL + pgvector. L'ingestion tourne de bout en bout : analyse, insertion des disciplines et des unités, vectorisation par lots, stockage. La génération se fait derrière un service FastAPI avec un agent LangGraph.",
		result:
			"L'analyseur est validé sur un vrai document et la chaîne d'ingestion tourne de bout en bout ; l'agent de génération et la couche FastAPI sont le travail en cours. Le prototype d'interface mène déjà un enseignant de la classe et de la discipline jusqu'à une leçon titrée et minutée.",
		period: "2026 — aujourd'hui",
	},
	echolens: {
		tagline: "Un signal audio lu de quatre façons : parole, émotion, événements sonores, locuteur",
		summary:
			"Une plateforme web qui prend un fichier envoyé ou le micro en direct, calcule les représentations temps-fréquence du signal et en extrait la transcription, l'émotion du locuteur, les événements sonores et l'identité du locuteur. Projet d'équipe de Master 2, soutenu le 9 décembre 2026 ; j'en étais le responsable technique.",
		problem:
			"Chacune de ces tâches vit d'habitude dans son propre notebook, avec son propre prétraitement et sa propre idée de ce qu'est une prédiction sûre. Réunies dans un même produit, elles doivent partager une chaîne audio, répondre presque en temps réel sur un CPU et dire à quel point on peut se fier à leurs probabilités.",
		approach:
			"Un cœur de calcul pur (audio, variables, modèles) partagé par les scripts d'entraînement Kaggle et une API Flask, pour que l'entraînement et le service ne puissent pas diverger. Deux familles de modèles par tâche : des CRNN sur log-Mel à 64 bandes pour le profil temps réel, des têtes sur un encodeur Whisper figé pour le profil qualité, chaque modèle calibré par temperature scaling. faster-whisper pour la transcription. Une interface React et TypeScript, un flux WebSocket qui analyse les deux dernières secondes toutes les demi-secondes, des exports JSON, CSV et PDF, et une image Docker qui tourne sans GPU.",
		result:
			"Livré et soutenu. Sur des données mises de côté, un F1 macro de 0,75 pour l'émotion (six classes, CREMA-D et RAVDESS) et de 0,83 pour les événements sonores (ESC-50, cinq plis), avec une erreur de calibration réduite sur chaque modèle. Les poids sont publiés sur Hugging Face à des révisions figées.",
	},
	"dlec-erp-assistant": {
		title: "Assistant ERP pour DLEC",
		tagline: "Un ERP déployé par script, puis rendu utilisable en lui posant des questions",
		summary:
			"Un ERP Axelor pour DLEC, une entreprise commerciale, installé et configuré de bout en bout par script ; un assistant qui le pilote en langage naturel par des outils MCP ; et un site vitrine alimenté par le propre catalogue de l'ERP.",
		problem:
			"Un ERP ne rapporte que si le personnel du magasin l'utilise vraiment, et ses écrans sont faits pour des comptables, pas pour un vendeur qui demande combien de vélos il reste. Configuré à la main, il ne peut pas non plus être reconstruit le jour où il faut changer de serveur.",
		approach:
			"Axelor Open Suite et PostgreSQL sous Docker, avec des scripts numérotés qui installent les applications, chargent les données de référence, la société, le stock initial et le plan comptable SYSCOHADA, plus la sauvegarde, la restauration et une mise en production en HTTPS. L'assistant est un ensemble d'outils de lecture et d'écriture sur l'API REST d'Axelor, exposés par un serveur MCP et une application de chat FastAPI : il agit avec la session et les droits Axelor de l'utilisateur connecté, cache les prix d'achat et les marges aux rôles qui ne doivent pas les voir, demande confirmation avant toute écriture et gère la connexion à deux facteurs. Le site public est généré à partir d'un catalogue exporté à travers une liste blanche de champs, et prend les commandes par WhatsApp.",
		result:
			"L'ERP s'installe sur une base vide par script, en suivant une procédure écrite. L'assistant répond aux questions sur le stock, les ventes et les factures impayées et déroule une vente du devis au paiement, testée de bout en bout via l'API. Le site vitrine est en ligne ; sa refonte est en relecture.",
	},
	"vidp-edge": {
		tagline: "Une chaîne vidéo qui reste utile quand le réseau ne l'est plus",
		summary:
			"Une chaîne vidéo adaptative entre deux nœuds Edge aux ressources limitées et un Cloud. Chaque Edge détecte la langue, écrit les sous-titres et encode en 360p et 480p sur place, garde l'original et n'envoie que ce qui est utile. Projet de groupe du cours de Cloud Computing, que je pilote.",
		problem:
			"Envoyer chaque vidéo brute au Cloud suppose un lien rapide et fiable. Sur un WAN bridé ou coupé, une chaîne naïve perd des données ou se bloque, et personne ne peut dire après coup lequel des deux s'est produit.",
		approach:
			"Onze débats d'architecture tranchés et consignés avant toute ligne de code, chacun avec les options écartées et pourquoi. Des services Edge pour l'ingestion, le transcodage, la transcription avec faster-whisper et un tampon sur disque ; un Cloud FastAPI et PostgreSQL qui déduplique les envois rejoués et construit les playlists HLS ; un WAN bridé avec tc et protégé par mTLS ; Prometheus, Grafana et eBPF sur un chemin séparé. Les hypothèses risquées sont d'abord testées dans des spikes, et je relis et fusionne chaque pull request.",
		result:
			"Phase de conception close et documentée ; implémentation en cours, sprint après sprint. L'objectif est mesurable : une coupure de deux minutes sans aucune perte, trois modes de traitement et un redéploiement complet depuis une machine vierge en quelques minutes.",
		period: "2026 — aujourd'hui",
	},
	"whatsapp-agent": {
		title: "Agent de recherche WhatsApp",
		tagline: "Deux agents enchaînés, une mémoire et un outil de recherche, joignables depuis un téléphone",
		summary:
			"Une expérience d'automatisation : une conversation WhatsApp acheminée à travers deux agents LLM enchaînés, l'un qui garde la mémoire de la conversation, l'autre équipé d'un outil de recherche web en direct.",
		problem:
			"La plupart des assistants vivent derrière une application web que personne n'ouvre deux fois. L'interface que les gens ici utilisent toute la journée, c'est WhatsApp — et un modèle seul, sans mémoire ni accès à l'information du moment, ne peut pas y tenir une conversation utile.",
		approach:
			"Un workflow n8n déclenché par les messages WhatsApp entrants. Le premier agent tourne sur Groq avec un nœud de mémoire conversationnelle ; le second tourne sur Google Gemini et peut lancer une recherche Google via SerpApi quand la question demande des faits que le modèle n'a pas. La réponse repart par le même canal.",
		result:
			"Une boucle qui fonctionne de bout en bout, du message à la réponse sourcée, et une leçon concrète sur l'endroit où l'orchestration casse : les modèles de repli et les délais d'attente des outils comptent plus que la formulation du prompt.",
	},
	autoremplir: {
		tagline: "Remplir des formulaires à partir d'un profil, selon la règle qu'un champ vide vaut mieux qu'un champ faux",
		summary:
			"Une extension Chrome qui remplit les formulaires de candidature, les inscriptions administratives et les Google Forms à partir d'un profil gardé uniquement dans le navigateur. Elle n'envoie jamais rien : c'est l'utilisateur qui vérifie et envoie. Construite pour mes propres candidatures, aujourd'hui en version 0.4.",
		problem:
			"Chaque candidature demande le même nom, la même date de naissance, la même école et le même paragraphe de motivation, avec une mise en page différente à chaque fois. Le remplissage automatique du navigateur ne connaît qu'une poignée de champs, et un outil qui se trompe est pire que rien : il met vos coordonnées dans la case du contact d'urgence, ou coche une case que vous n'avez jamais lue.",
		approach:
			"Pour chaque champ, l'extension lit le texte qui le décrit (libellé, attributs ARIA, texte indicatif, titre de la question Google Forms), le normalise et le compare à des mots-clés français et anglais. Des garde-fous refusent ce à quoi elle ne doit pas toucher : les champs qui concernent une autre personne, les questions ouvertes, les champs pièges, et toute valeur que le profil ne contient pas. Boutons radio, cases à cocher et listes déroulantes sont choisis grâce à des synonymes connus et vérifiés après sélection. Plusieurs profils, des réponses longues réutilisables insérées depuis le menu contextuel, et des suggestions apprises de ce que l'utilisateur tape lui-même, qui sont proposées et jamais enregistrées sans accord. Les données restent dans chrome.storage.local ; rien ne part vers un serveur.",
		result:
			"Une extension Manifest V3 qui fonctionne, avec une suite de tests qui remplit des pages de test locales dans Chrome sans interface et vérifie chaque champ par rapport à sa valeur attendue, lancée à chaque push par GitHub Actions. Les limites connues sont écrites : les grilles, les échelles linéaires, les questions à fichier et les formulaires intégrés depuis un autre site sont laissés de côté.",
		period: "2026 — aujourd'hui",
	},
	"ecommerce-bigquery": {
		title: "Entrepôt de données e-commerce",
		tagline: "Modélisation dimensionnelle sous les contraintes de BigQuery Sandbox",
		summary:
			"Un petit entrepôt analytique construit à partir de données e-commerce publiques : modélisation dimensionnelle, optimisation BigQuery et une analyse exploratoire des ventes publiée dans Looker Studio.",
		problem:
			"Des événements de commande bruts ne répondent à aucune question métier, et une requête naïve sur une grande table de ventes est à la fois lente et coûteuse. L'offre Sandbox le rend explicite — pas de facturation, des quotas stricts, donc la disposition de la table est le seul levier qui reste.",
		approach:
			"Une modélisation dimensionnelle appliquée à des données e-commerce publiques, puis optimisée pour le moteur : une table de faits clusterisée pour que les filtres récurrents — date, produit, utilisateur — ne lisent que ce dont ils ont besoin, le tout dans les limites du mode Sandbox. L'analyse est écrite en SQL et publiée sous forme de rapport Looker Studio plutôt que gardée dans un notebook que moi seul pourrais exécuter.",
		result:
			"Un entrepôt dont le volume lu reste proportionnel à la question posée, et un rapport de ventes que n'importe qui peut ouvrir et filtrer sans toucher au SQL.",
	},
	"lake-monoun": {
		title: "Lac Monoun",
		tagline: "Chercher la météo qui a précédé une éruption limnique, et n'en trouver aucune",
		summary:
			"Quarante-deux ans de météo quotidienne sur le lac Monoun (1983–2024) fouillés pour trouver les conditions qui ont précédé l'éruption de gaz du 15 août 1984 : des règles d'association avec FP-Growth d'abord, puis des motifs graduels avec GRAANK.",
		problem:
			"L'éruption de 1984 est souvent reliée à un retournement convectif déclenché par la météo. Si c'est le cas, une combinaison de conditions extrêmes devrait apparaître juste avant — et sa fréquence sous un climat qui se réchauffe vaudrait la peine d'être mesurée.",
		approach:
			"Des réanalyses quotidiennes NASA POWER (pluie, températures minimale et maximale, vent, pression en surface) transformées en transactions d'items discrétisés, avec des seuils vérifiés contre les centiles climatologiques. FP-Growth sous Weka à plusieurs niveaux de support, des règles filtrées pour la redondance et pour une confiance supérieure au support propre du conséquent, puis une fenêtre pré-éruption et des tests de tendance sur la période. Trois hypothèses écrites avant les résultats. GRAANK relit ensuite les mêmes séries sans les découper en items, sous forme de motifs graduels du type « plus X, moins Y ».",
		result:
			"Les trois hypothèses sont rejetées. Aucune règle ne relie deux extrêmes, puisque chaque extrême appartient à sa propre saison ; aucun item extrême n'apparaît dans les sept jours qui précèdent l'éruption ; et la signature candidate se révèle être un motif de mousson ordinaire, qui devient significativement plus rare sur la période. Un résultat négatif net, rédigé en entier.",
	},
	"electricity-forecast-uk": {
		title: "Demande d'électricité au Royaume-Uni",
		tagline: "Séparer ce qui se répète de ce qui reste à expliquer",
		summary:
			"Une étude de séries temporelles de la consommation d'électricité en Grande-Bretagne : décomposer six ans de demande à la demi-heure, puis lire les résidus pour y trouver ce que le modèle saisonnier ne capture pas.",
		problem:
			"Une série de demande qui varie de plusieurs milliers de mégawatts chaque jour ne dit rien à l'œil nu. Ajuster un modèle de prévision avant de comprendre cette structure, c'est finir par modéliser un calendrier en l'appelant prédiction.",
		approach:
			"Une décomposition saisonnière de la série 2015–2021, puis une analyse systématique des résidus — changements de variance, pics isolés, ruptures de régime — pour décider ce qui a sa place dans un modèle de prévision et ce qui relève d'un artefact de mesure.",
		result:
			"Une séparation nette de la composante périodique et du résidu, et une courte liste d'anomalies à examiner avant d'ajuster le moindre modèle de prévision sur la série.",
	},
	"healthtech-assistant": {
		tagline: "Un assistant conversationnel bilingue, construit en 48 heures de hackathon",
		summary:
			"Un projet d'équipe pour l'AI Innovation Hackathon : un assistant conversationnel qui aide les patients à accéder à leurs informations de santé et à vraiment les comprendre, avec une synthèse vocale bilingue pour qu'une réponse puisse être écoutée autant que lue.",
		problem:
			"L'information médicale est écrite pour les soignants, pas pour les patients, et la langue est une barrière à part entière — dans un contexte bilingue, un patient qui ne comprend pas un diagnostic dans une langue ne le comprend souvent pas mieux dans l'autre.",
		approach:
			"Une chaîne LLM orchestrée par LangChain derrière un backend FastAPI, une interface React/TypeScript et des modèles Hugging Face pour la synthèse vocale bilingue.",
		result:
			"Livré en équipe dans les délais du hackathon, avec un parcours qui fonctionne de la question du patient à une réponse parlée et compréhensible.",
	},
};
