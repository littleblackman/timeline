# Anachronie Cinéma

Un jeu de cartes : classez les films du plus ancien au plus récent. Le code est en JavaScript pur, sans aucune bibliothèque.

**C'est un cours de 2019, remis à jour en décembre 2026.** Le jeu se construit en six étapes, une par branche.

**[Jouer en ligne](https://littleblackman.github.io/timeline/)**

![Le jeu : trois affiches de films à classer, devant une horloge](assets/image/preview.jpg)

## Règles

- Retournez les cartes, puis classez-les : à la souris, au doigt, ou avec les flèches de chaque carte.
- Les 6 premiers niveaux ont 3 cartes et rapportent 20 points. Les 4 derniers ont 4 cartes et rapportent 25 points.
- Vous avez 7 jokers pour toute la partie. Chacun dévoile l'année d'un film.
- Une erreur, et la partie recommence au niveau 1.

## Lancer le projet

```bash
git clone https://github.com/littleblackman/timeline.git
```

Ouvrez ensuite `index.html` dans un navigateur. Il n'y a rien à installer et aucune clé à demander, mais il faut une connexion internet : les films viennent de [Wikidata](https://www.wikidata.org) et les affiches de [TMDB](https://www.themoviedb.org).

## Organisation du code

| Fichier | Rôle |
|---|---|
| `js/films.js` | La liste des films du jeu : identifiants Wikidata et adresses des affiches |
| `js/wikidata.js` | Demande les titres, les dates et les réalisateurs |
| `js/card.js` | Une carte |
| `js/sortable.js` | Le tri par glisser-déposer |
| `js/gameManager.js` | Les niveaux, les points et les jokers |
| `js/main.js` | Démarre la partie |

### Ajouter un film

Ajoutez une ligne dans `js/films.js`, avec l'identifiant Wikidata du film (`Q83495` pour *Matrix*) et l'adresse de son affiche :

```js
Q83495: "/pEoqbqtLc4CcwDUDqxmEDSWpWTZ.jpg", // Matrix
```

L'adresse de l'affiche est le champ `poster_path` de l'API TMDB. Elle est facultative : avec `""`, la carte a un fond de couleur.

## Suivre le cours

La version actuelle est la dernière étape. Les précédentes montrent comment le jeu s'est construit :

| Branche | Année | Étape |
|---|---|---|
| `06_vanilla_js` | 2026 | Version actuelle : JavaScript pur, données de Wikidata et affiches de TMDB |
| `05_bonus_difficulty` | 2019 | Ajouter les niveaux, les points et les jokers |
| `04_customize_html_css` | 2019 | Soigner la présentation |
| `03_finish_game` | 2019 | Terminer la boucle de jeu |
| `02_organize_code_POO` | 2019 | Organiser le code en classes |
| `01_jquery_firstStep` | 2019 | Première version : trois cartes et un classement |

## Ce qu'on y apprend

- Organiser un jeu en classes
- Interroger une API avec `fetch`, `async` et `await`, et gérer les pannes
- Créer des éléments à partir d'une balise `<template>`
- Trier par glisser-déposer, à la souris et au doigt, avec les événements `pointer`
- Jouer une animation CSS une seule fois, avec `animationend`
- Prévoir une solution de secours quand une image ne se charge pas
- Mélanger une liste avec l'algorithme de Fisher-Yates

## Pour aller plus loin

Quelques idées d'exercices : garder le meilleur score avec `localStorage`, ajouter un chronomètre, ou créer une version avec des livres ou des inventions.

## Les étapes de 2019

Les étapes 01 à 05 utilisaient jQuery. Voici par quoi il a été remplacé :

| JavaScript pur (2026) | jQuery (2019) |
|---|---|
| `document.querySelector('#points').textContent = …` | `$('#points').html(…)` |
| `element.addEventListener('click', …)` | `$('.card').click(…)` |
| `await fetch(url)`, avec `try` et `catch` | `$.get(url).done(…).fail(…)` |
| une balise `<template>` et `cloneNode(true)` | `origin.clone()` |
| `js/sortable.js` | `.sortable()` de jQuery UI |

Pour les lancer, il faut une clé de l'API [TMDB](https://www.themoviedb.org/settings/api), à mettre à la place de `VOTRE_CLE_API`. Sous Linux, corrigez aussi le nom du fichier jQuery dans `index.html` : `jquery-3-3-1.js`, sans majuscule.

## Crédits

- Données des films : [Wikidata](https://www.wikidata.org), licence CC0.
- Affiches : [TMDB](https://www.themoviedb.org). Elles appartiennent à leurs ayants droit et n'apparaissent dans ce dépôt que sur la capture d'écran. *This product uses the TMDB API but is not endorsed or certified by TMDB.*
- Image de fond : image de 2019, d'origine non retrouvée (fichier `time-2034990_1920.jpg`, sans doute Pixabay).
