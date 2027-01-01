---
title: Coordonner des humains et des agents IA
short: Humains et agents IA
date: 2027-01-01
lang: fr
summary: Sur VidP-Edge, j'ai coordonné une équipe de quatre étudiants et quatre agents IA. Le code n'a jamais été le problème. La coordination, si.
themes: [ai, work, future]
---

En décembre, sur notre projet de cloud computing, quatre agents IA écrivaient du code en parallèle pendant que notre équipe de quatre étudiants relisait. Je relisais et fusionnais moi-même chaque pull request. Au bout de quelques jours, j'ai compris que je ne passais presque plus de temps à programmer. Je passais mon temps à décider.

Ce billet raconte ce qui a marché, ce qui a cassé, et pourquoi je pense que ce n'est pas une particularité de notre projet.

## Ce qui a cassé

Le premier problème n'a pas été la qualité du code. Les agents écrivaient des tests, les faisaient passer, ouvraient des PR propres. Le problème, c'était la cohérence entre eux.

Deux agents qui lisent la même interface peuvent la comprendre de deux façons. Chacun produit une PR correcte, et les deux ensemble ne fonctionnent pas. Pire : plusieurs PR touchaient les mêmes fichiers (le README, le journal du projet). Fusionnées dans le mauvais ordre, elles entraient en conflit, et il fallait renvoyer un agent corriger ce qu'un autre venait de changer.

Le deuxième problème a été plus bête. Un soir, les agents se sont arrêtés d'un coup : la limite d'usage du compte était atteinte, et une partie de leur travail n'avait pas été poussée sur GitHub. Du travail qui n'est pas poussé n'existe pas. Depuis, la première consigne à la reprise est toujours la même : pousser d'abord, continuer ensuite.

Le troisième problème, c'était moi. Quatre agents qui posent chacun leurs questions, c'est trop à suivre pour une seule personne qui a aussi des cours. Je suis passé à trois agents actifs, avec une règle simple : décider seul, et ne me demander mon avis que sur trois sujets, le contrat d'interface, une suppression, ou un changement de périmètre.

## Ce qui a marché

Trois outils, tous très peu technologiques.

**Un contrat d'interface écrit avant le code.** Le format des messages entre l'Edge et le Cloud est décrit dans un fichier de code partagé et dans un document. Quand un agent a demandé comment décrire les morceaux de la vidéo originale, j'ai tranché, le contrat a été mis à jour, et seulement ensuite les agents ont codé. Une question réglée une fois dans le contrat évite quatre interprétations.

**Un journal des décisions.** Chaque décision y est notée avec les options écartées et la raison. Nous avons mené une douzaine de débats d'architecture avant d'écrire la première ligne. Pour un agent qui repart de zéro à chaque session, ce journal est la mémoire du projet. Pour nous aussi, d'ailleurs.

**Un ordre de fusion explicite.** À chaque point d'étape, la liste des PR à fusionner et leur ordre. Cela paraît bureaucratique. C'est ce qui a fait disparaître la plupart des conflits.

Une nuit, j'ai même délégué la fusion à un agent, avec des règles écrites : vérifications vertes, aucun conflit, aucune PR touchant au contrat sans décision notée dans le journal. Treize PR ont été fusionnées cette nuit-là. Cela n'a été possible que parce que les règles existaient déjà sur papier.

## La valeur se déplace

Ce que j'ai vécu à petite échelle ressemble beaucoup à ce que décrivent les études récentes.

En juillet 2025, le [sondage Stack Overflow auprès de plus de 49 000 développeurs](https://stackoverflow.blog/2025/07/29/developers-remain-willing-but-reluctant-to-use-ai-the-2025-developer-survey-results-are-here/) montrait que 80 % d'entre eux utilisaient des outils d'IA, mais que seuls 29 % faisaient confiance à leur exactitude. La première frustration citée, par 45 % des répondants : des solutions « presque justes, mais pas tout à fait ». Presque juste, c'est exactement ce qui coûte du temps de vérification.

Le même mois, l'organisme METR a publié [un essai contrôlé](https://metr.org/blog/2025-07-10-early-2025-ai-experienced-os-dev-study/) avec 16 développeurs expérimentés : avec l'IA, ils mettaient 19 % de temps en plus, tout en croyant avoir été 20 % plus rapides. METR précise lui-même que ce résultat est daté. Dans [sa mise à jour de février 2026](https://metr.org/blog/2026-02-24-uplift-update/), il explique qu'il doit revoir son protocole, notamment parce que de plus en plus de développeurs refusent de participer s'ils doivent travailler sans IA. Ce que je retiens, c'est l'écart entre l'impression de vitesse et la mesure : on ne sait pas bien juger soi-même ce que l'outil nous fait gagner.

En septembre 2026, [le rapport de Qodo](https://www.qodo.ai/blog/state-of-ai-code-quality-report-2026/), un éditeur d'outils de revue de code (ce qui invite à lire ses chiffres avec prudence), interrogeait 500 développeurs et 300 responsables américains. Pour 26 % de chaque groupe, relire et valider le code produit par l'IA est la principale contrainte de livraison. Seuls 35 % des développeurs disent que les agents respectent toujours les standards de leur organisation.

Enfin, la [mise à jour d'août 2026 de l'étude de Stanford](https://digitaleconomy.stanford.edu/news/canariesaug26/) d'Erik Brynjolfsson, Bharat Chandar et Ruyu Chen, fondée sur les données de paie d'ADP, montre qu'en juin 2026 l'emploi des 22-25 ans dans les métiers les plus exposés à l'IA était environ 19 % en dessous de celui de leurs pairs dans les métiers moins exposés. Les travailleurs expérimentés ne montrent pas d'écart comparable. Les auteurs insistent : ce sont des tendances descriptives, pas une preuve de cause.

Mis bout à bout, ces chiffres racontent la même chose que mon mois de décembre. Produire du code coûte de moins en moins cher. Ce qui garde de la valeur, c'est savoir quoi construire, vérifier que c'est juste, et décider quand deux solutions correctes ne vont pas ensemble.

## Ce que j'en retiens

Pour un étudiant comme moi, c'est à la fois inquiétant et clarifiant. Inquiétant, parce que les tâches qu'on confiait aux débutants sont celles que les agents font le mieux. Clarifiant, parce que ce qu'il faut apprendre devient plus net : écrire une spécification que personne ne peut mal lire, tenir une trace de ses décisions, et savoir dire non à une PR qui passe les tests mais casse le reste.

Les agents accélèrent l'exécution. Ils ne remplacent pas quelqu'un qui décide, et ils rendent cette personne beaucoup plus visible quand elle manque.
