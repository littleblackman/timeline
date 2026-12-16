# Anachronie Cinéma

Un jeu de cartes : classez les films du plus ancien au plus récent. Le code est en JavaScript pur, sans aucune bibliothèque.

**C'est un cours de 2019, remis à jour en décembre 2026.** Les étapes 01 à 05 utilisent jQuery. L'étape 06 recode le jeu sans lui.

**[Jouer en ligne](https://littleblackman.github.io/timeline/)**

![Le jeu : trois cartes de films à classer, devant une horloge](assets/image/preview.jpg)

## Règles

- Retournez les cartes, puis classez-les : à la souris, au doigt, ou avec les flèches de chaque carte.
- Les 6 premiers niveaux ont 3 cartes et rapportent 20 points. Les 4 derniers ont 4 cartes et rapportent 25 points.
- Vous avez 7 jokers pour toute la partie. Chacun dévoile l'année d'un film.
- Une erreur, et la partie recommence au niveau 1.

## Lancer le projet

```bash
git clone https://github.com/littleblackman/timeline.git
```

Ouvrez ensuite `index.html` dans un navigateur. Il n'y a rien à installer et aucune clé à demander, mais il faut une connexion internet : les films viennent de [Wikidata](https://www.wikidata.org).

## Suivre le cours

| Branche | Année | Étape |
|---|---|---|
| `01_jquery_firstStep` | 2019 | Trois cartes, un classement, avec jQuery et jQuery UI |
| `02_organize_code_POO` | 2019 | Organiser le code en classes |
| `03_finish_game` | 2019 | Terminer la boucle de jeu |
| `04_customize_html_css` | 2019 | Soigner la présentation |
| `05_bonus_difficulty` | 2019 | Ajouter les niveaux, les points et les jokers |
| `06_vanilla_js` | 2026 | Recoder le jeu en JavaScript pur, avec Wikidata |

Les étapes 01 à 05 demandent une clé de l'API [TMDB](https://www.themoviedb.org/settings/api), à mettre à la place de `VOTRE_CLE_API`. Sous Linux, il faut aussi corriger le nom du fichier jQuery dans `index.html` : `jquery-3-3-1.js`, sans majuscule.

## De jQuery au JavaScript pur

| jQuery | JavaScript pur |
|---|---|
| `$('#points').html(…)` | `document.querySelector('#points').textContent = …` |
| `$('.card').click(…)` | `element.addEventListener('click', …)` |
| `$.get(url).done(…).fail(…)` | `await fetch(url)`, avec `try` et `catch` |
| `origin.clone()` | une balise `<template>` et `cloneNode(true)` |
| `.sortable()` de jQuery UI | `js/sortable.js`, avec les événements `pointer` |

## Organisation du code

| Fichier | Rôle |
|---|---|
| `js/films.js` | La liste des films du jeu : leurs identifiants Wikidata |
| `js/wikidata.js` | Demande les titres, les dates et les réalisateurs |
| `js/card.js` | Une carte |
| `js/sortable.js` | Le tri par glisser-déposer |
| `js/gameManager.js` | Les niveaux, les points et les jokers |
| `js/main.js` | Démarre la partie |

Pour ajouter un film, recopiez son identifiant Wikidata (par exemple `Q83495` pour *Matrix*) dans `js/films.js`.

## Pour aller plus loin

Quelques idées d'exercices : garder le meilleur score avec `localStorage`, ajouter un chronomètre, ou créer une version avec des livres ou des inventions.

## Crédits

- Données des films : [Wikidata](https://www.wikidata.org), licence CC0.
- Image de fond : image de 2019, d'origine non retrouvée (fichier `time-2034990_1920.jpg`, sans doute Pixabay).
