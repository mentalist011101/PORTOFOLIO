# Écrire dans l'espace Beyond

Un fichier `.md` = un texte. Le nom du fichier devient l'adresse de la page :
`content/reflections/societe-2030.md` → `/beyond/reflections/societe-2030`.
Pas d'espaces ni d'accents dans le nom du fichier.

Chaque fichier commence par un en-tête entre deux lignes `---`, puis le texte.
Après avoir ajouté ou modifié un fichier : commit, push, Vercel publie.

## Traduire un texte (français ↔ anglais)

Le site existe en français (`/fr/…`) et en anglais (`/en/…`). Un texte s'écrit une seule fois,
dans sa langue (champ `lang`). Sa traduction est un fichier **du même nom** dans le sous-dossier
de l'autre langue :

```
content/reflections/mon-texte.md        ← l'original, lang: fr
content/reflections/en/mon-texte.md     ← sa traduction anglaise
```

La traduction ne redonne que les champs de texte et le corps ; la date, les thèmes, le niveau,
la vidéo et `demo` restent ceux de l'original :

```md
---
title: My text
short: My text
summary: The hook, in English.
tldr: (vulgarisation seulement) The idea in one sentence.
---

The body, in English.
```

Sans traduction, la page de l'autre langue affiche l'original avec une note qui le signale,
et son adresse canonique renvoie vers l'original (pas de contenu en double pour les moteurs).
Supprimer un original ? Supprimer aussi ses traductions dans `en/` ou `fr/`.

## Réflexions — `content/reflections/`

```md
---
title: Ce que sera la société en 2030
short: La société en 2030
date: 2026-11-02
lang: fr
summary: Une phrase qui donne envie de lire, affichée sous le titre.
themes: [society, future, ai]
---

Le texte, en Markdown.

## Un intertitre

Un paragraphe avec du *italique*, du **gras** et un [lien](https://exemple.org).

> Une citation mise en avant.

- une liste
- à puces
```

- `short` (facultatif) : libellé court affiché dans le graphe des idées.
- `themes` : les thèmes relient les réflexions entre elles dans le graphe.
  Ce sont des clés communes aux deux langues : réutiliser exactement le même mot d'un texte
  à l'autre, même pour un texte en français (`ai`, pas `IA` ici et `ia` là). Thèmes déjà
  utilisés : `ai`, `society`, `future`, `work`, `education`.
- `lang` : `fr` ou `en`, la langue dans laquelle le texte est écrit.
- `demo: true` : marque le texte comme placeholder. Supprimer la ligne pour un vrai texte.

## Vulgarisation — `content/explainers/`

```md
---
title: Qu'est-ce qu'un graphe de connaissances ?
date: 2026-11-02
lang: fr
level: beginner
summary: Une phrase d'accroche, affichée sur la leçon au tableau.
tldr: L'idée en une phrase, mise en avant en haut de la page.
video: dQw4w9WgXcQ
---

L'explication, en Markdown (mêmes possibilités que les réflexions).
```

- `level` : `beginner`, `intermediate` ou `advanced`.
- `video` (facultatif) : l'identifiant YouTube, c'est-à-dire ce qui suit `v=` dans
  l'adresse de la vidéo. Sans cette ligne, la page indique « video coming ».

## Inspirations — `src/data/inspirations.ts`

Les inspirations sont courtes : elles vivent dans un fichier de données plutôt que dans `content/`.
Une entrée = une chaîne de la télé, dans l'ordre du fichier.

```ts
{
	id: "un-identifiant-unique",
	demo: false,
	kind: "video",            // ou "link"
	youtube: "aircAruvnKk",   // pour une vidéo : ce qui suit `v=` dans l'adresse
	// url: "https://…",      // pour un lien, à la place de youtube
	title: "Titre",
	by: "Auteur ou chaîne",
	topic: "ai",              // design, robotics, ai, science ou other
	note: "Pourquoi ça m'a marqué, en une ou deux phrases.",
	lang: "fr",
},
```

## Poèmes — `content/poems/`

```md
---
title: Titre du poème
date: 2026-11-02
lang: fr
---

Premier vers
deuxième vers

Une ligne vide sépare les strophes.
```

- Chaque retour à la ligne est conservé tel quel : pas de Markdown dans les poèmes.
- `author` (facultatif) : seulement pour un texte qui n'est pas de moi.
