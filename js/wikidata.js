const WIKIDATA_URL = "https://query.wikidata.org/sparql";

/**
 * Demande à Wikidata les informations des films
 * @param {string[]} ids identifiants Wikidata, par exemple ["Q83495"]
 * @returns {Promise<object[]>} une liste de { id, title, directors, year }
 */
async function fetchMovies(ids) {
    // "mul" contient les noms identiques dans toutes les langues
    const query = `
        SELECT ?film ?type ?value ?lang WHERE {
            VALUES ?film { ${ids.map(id => "wd:" + id).join(" ")} }
            { ?film wdt:P577 ?value. BIND("date" AS ?type) }
            UNION
            { ?film rdfs:label ?value. BIND("title" AS ?type) BIND(LANG(?value) AS ?lang)
              FILTER(?lang IN ("fr", "mul")) }
            UNION
            { ?film wdt:P57 ?person. ?person rdfs:label ?value. BIND("director" AS ?type) BIND(LANG(?value) AS ?lang)
              FILTER(?lang IN ("fr", "mul")) }
        }`;

    const response = await fetch(WIKIDATA_URL + "?" + new URLSearchParams({ query, format: "json" }), {
        signal: AbortSignal.timeout(20000)
    });
    if (!response.ok) {
        throw new Error("Wikidata a répondu " + response.status);
    }
    const data = await response.json();

    // Wikidata renvoie une ligne par information : on les regroupe par film
    const movies = new Map();
    for (const row of data.results.bindings) {
        const id = row.film.value.split("/").pop();
        if (!movies.has(id)) {
            movies.set(id, { id, title: null, directors: new Set(), year: Infinity });
        }
        const movie = movies.get(id);
        const value = row.value.value;

        if (row.type.value === "date") {
            // un film a souvent plusieurs dates de sortie : on garde la première
            const year = parseInt(value, 10);
            if (year) movie.year = Math.min(movie.year, year);
        } else if (row.type.value === "director") {
            movie.directors.add(value);
        } else if (movie.title === null || row.lang.value === "fr") {
            movie.title = value;
        }
    }

    return [...movies.values()]
        .filter(movie => movie.title && movie.year !== Infinity)
        .map(movie => ({ ...movie, directors: [...movie.directors] }));
}
