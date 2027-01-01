---
title: Le treillis de concepts, expliqué avec une classe
date: 2027-01-01
lang: fr
level: beginner
summary: Comment regrouper des élèves selon ce qu'ils ont en commun, sans rien deviner, et pourquoi cela intéresse l'IA explicable.
tldr: L'analyse formelle de concepts range des objets dans une hiérarchie de groupes, chacun défini exactement par les propriétés que tous ses membres partagent.
---

Quand j'étais instituteur, je regroupais souvent mes élèves : ceux qui ont du mal en calcul, ceux qui lisent déjà bien, ceux qui chantent à la chorale. Ces groupes se chevauchaient, et je les faisais de tête. L'analyse formelle de concepts (en anglais *Formal Concept Analysis*, FCA) fait la même chose, mais sans rien laisser au hasard. C'est la méthode au cœur de mon mémoire, et elle s'explique très bien avec une salle de classe.

## Un tableau, et rien d'autre

On part d'un tableau. En lignes, des objets ; en colonnes, des propriétés ; une croix quand l'objet a la propriété. Prenons cinq élèves et quatre propriétés :

| Élève | Lunettes | Aime les maths | Foot | Chorale |
|---|:-:|:-:|:-:|:-:|
| Awa | | × | | × |
| Ben | × | × | × | |
| Chantal | × | × | | |
| Didier | | | × | |
| Esther | | × | | × |

Ce tableau s'appelle un **contexte formel**. C'est tout ce dont la méthode a besoin : pas de distance, pas de probabilité, pas de paramètre à régler.

## Deux questions qu'on peut toujours poser

À partir du tableau, on peut toujours poser deux questions.

1. Pour un groupe d'élèves : **quelles propriétés ont-ils tous en commun ?** Pour Awa et Esther, la réponse est « aime les maths » et « chorale ».
2. Pour une liste de propriétés : **quels élèves les ont toutes ?** Pour « lunettes », la réponse est Ben et Chantal.

Un **concept** est un couple (groupe d'élèves, liste de propriétés) qui se répond parfaitement : les propriétés sont exactement celles que tous les élèves du groupe partagent, et le groupe contient exactement les élèves qui ont toutes ces propriétés. Le groupe s'appelle l'**extension** du concept, la liste son **intension**.

Pour les lecteurs qui aiment les définitions : si A est un ensemble d'objets et B un ensemble de propriétés, on note A′ les propriétés communes à tous les objets de A, et B′ les objets qui ont toutes les propriétés de B. Le couple (A, B) est un concept formel si et seulement si A′ = B et B′ = A.

## Les concepts de notre classe

Prenons « lunettes ». Les élèves qui portent des lunettes sont Ben et Chantal. Mais qu'ont-ils en commun ? Les lunettes, et aussi le goût des maths. Le concept n'est donc pas « lunettes » tout court, c'est ({Ben, Chantal}, {lunettes, maths}). Le tableau vient de nous apprendre quelque chose : dans cette classe, tous ceux qui portent des lunettes aiment les maths.

En faisant ce travail pour toutes les combinaisons, on trouve exactement sept concepts :

| Extension (élèves) | Intension (propriétés communes) |
|---|---|
| Awa, Ben, Chantal, Didier, Esther | aucune |
| Awa, Ben, Chantal, Esther | maths |
| Ben, Didier | foot |
| Awa, Esther | maths, chorale |
| Ben, Chantal | lunettes, maths |
| Ben | lunettes, maths, foot |
| aucun élève | les quatre propriétés |

Le premier et le dernier sont les deux extrêmes : toute la classe, qui ne partage aucune propriété, et le groupe vide, qui « a » toutes les propriétés puisqu'aucun élève ne vient le contredire.

## Du plus général au plus précis

Ces concepts s'ordonnent naturellement. Un concept est **plus spécifique** qu'un autre quand son groupe d'élèves est inclus dans celui de l'autre. Plus le groupe est petit, plus la liste de propriétés communes est longue : les deux vont toujours en sens inverse.

On peut dessiner cet ordre comme un schéma, avec le concept le plus général en haut et le plus spécifique en bas :

- en haut, toute la classe ;
- en dessous, « maths » (quatre élèves) et « foot » (Ben et Didier) ;
- sous « maths », on trouve « maths et chorale » (Awa, Esther) et « lunettes et maths » (Ben, Chantal) ;
- Ben seul se trouve sous « lunettes et maths » et sous « foot » : c'est là que les deux branches se rejoignent ;
- tout en bas, le groupe vide.

Ce schéma est un **treillis** : deux concepts quelconques ont toujours un plus petit concept commun au-dessus d'eux et un plus grand concept commun en dessous. C'est un résultat général de la théorie, établi par Rudolf Wille au début des années 1980 et exposé dans le livre de Bernhard Ganter et Rudolf Wille, *Formal Concept Analysis: Mathematical Foundations* (Springer, 1999).

## Ce qu'on lit dans le treillis

Sans rien calculer de plus, le schéma raconte la classe :

- **tous ceux qui portent des lunettes aiment les maths**, puisque « lunettes » n'apparaît jamais sans « maths » ;
- **tous les choristes aiment les maths**, pour la même raison ;
- **aucun choriste ne joue au foot ni ne porte de lunettes** : le seul concept qui réunit ces propriétés est le groupe vide ;
- Ben est l'élève qui fait le pont entre le groupe « foot » et le groupe « lunettes et maths ».

Ces règles ne sont pas des estimations. Elles sont vraies pour chaque ligne du tableau, et on peut montrer l'élève qui les confirme ou celui qui les contredirait.

## Pourquoi cela intéresse l'IA explicable

Un réseau de neurones donne une réponse et un score de confiance, mais ce score ne dit pas si la prédiction est cohérente avec les régularités réellement présentes dans les données. L'analyse de concepts, elle, donne des groupes nommés et vérifiables.

Regardez encore nos sept concepts. Trois d'entre eux suffisent à reconstruire tout le tableau : « maths et chorale » (Awa, Esther), « lunettes et maths » (Ben, Chantal) et « foot » (Ben, Didier). Chaque croix du tableau appartient à au moins l'un de ces trois rectangles, et aucun ne contient de case vide. On peut donc décrire la classe avec trois **facteurs** au lieu de quatre propriétés. C'est l'idée de la factorisation booléenne de matrices, et c'est elle que j'utilise dans mon mémoire, avec les algorithmes GreCon et GreConD.

Le projet est de construire des classifieurs à partir de ces facteurs, de les faire tourner à côté d'un réseau de neurones sans le modifier, et de transformer leur désaccord en mesure d'incertitude. Quand le réseau prédit quelque chose que les facteurs contredisent, on peut dire quelles propriétés posent problème.

La première phase m'a aussi appris une leçon d'humilité. Sur les données de diabète Pima, mes classifieurs à base de facteurs atteignent la même précision que celle publiée par Makhalova et Trnecka (0,66), mais restent sous une simple régression logistique (0,74). La raison : avec la binarisation utilisée, 24 des 26 facteurs ne contenaient qu'une seule propriété. Des facteurs d'une seule propriété n'apportent aucune structure de plus que le tableau lui-même. Dans notre classe, c'est comme si chaque groupe ne réunissait que des élèves partageant une seule chose. Tout l'intérêt de la méthode vient des propriétés qui vont ensemble, et c'est là-dessus que portent les phases suivantes.
