const LAST_ROUND = 10;
const JOKERS = 7;

/**
 * Renvoie une copie mélangée de la liste (mélange de Fisher-Yates)
 */
function shuffle(list) {
    const copy = [...list];
    for (let i = copy.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
}

class GameManager {
    constructor() {
        this.hand = document.querySelector("#handPlayer");
        this.message = document.querySelector("#resultMessage");
        this.validButton = document.querySelector("#validAnswerButton");
        this.nextButton = document.querySelector("#nextButton");

        this.validButton.addEventListener("click", () => this.checkResult());
        this.nextButton.addEventListener("click", () => this.next());
        makeSortable(this.hand, () => this.isSorting);
    }

    // les 6 premiers niveaux ont 3 cartes et valent 20 points, les suivants 4 cartes et 25 points
    get nbCards() { return this.round > 6 ? 4 : 3; }
    get step()    { return this.round > 6 ? 25 : 20; }

    // nouvelle partie
    async start() {
        this.point = 0;
        this.round = 1;
        this.jokers = JOKERS;
        this.cards = [];
        this.isSorting = false;
        this.next = () => this.start();

        this.hand.replaceChildren();
        this.validButton.hidden = true;
        this.nextButton.hidden = true;
        this.showInfos();
        this.showMessage("Recherche des films sur Wikidata…");

        try {
            // une seule demande suffit pour toute la partie
            this.movies = shuffle(await fetchMovies(shuffle(Object.keys(FILMS)).slice(0, 60)));
        } catch (error) {
            console.error(error);
            this.showMessage("Wikidata ne répond pas. Vérifiez votre connexion, puis réessayez.", "lost");
            this.showNext("Réessayer");
            return;
        }
        this.startRound();
    }

    startRound() {
        this.cards = this.drawMovies(this.nbCards).map(movie => new Card(movie, this));
        this.hand.replaceChildren(...this.cards.map(card => card.element));
        this.isSorting = false;
        this.nextButton.hidden = true;
        this.showInfos();
        this.showMessage("Cliquez sur chaque carte pour découvrir les films.");
    }

    // tire des films de la pioche, tous d'années différentes
    drawMovies(nb) {
        const drawn = [];
        for (const movie of this.movies) {
            if (drawn.length < nb && drawn.every(other => other.year !== movie.year)) {
                drawn.push(movie);
            }
        }
        this.movies = this.movies.filter(movie => !drawn.includes(movie));
        return drawn;
    }

    onFlip() {
        this.showInfos();
        if (this.cards.every(card => card.isFlipped)) {
            this.isSorting = true;
            this.hand.classList.add("sorting");
            this.validButton.hidden = false;
            this.showMessage("Classez les films, du plus ancien au plus récent.");
        }
    }

    useJoker(card) {
        if (this.jokers === 0 || card.isYearVisible) return;
        this.jokers--;
        card.showYear();
        this.showInfos();
    }

    checkResult() {
        this.isSorting = false;
        this.hand.classList.remove("sorting");
        this.validButton.hidden = true;
        this.cards.forEach(card => card.showYear());

        // on lit l'ordre des cartes à l'écran
        const years = [...this.hand.children].map(element => this.cards.find(card => card.element === element).movie.year);
        const isSorted = years.every((year, i) => i === 0 || years[i - 1] < year);

        if (!isSorted) {
            this.showMessage(`Perdu ! Votre score : ${this.point} points.`, "lost");
            this.next = () => this.start();
            this.showNext("Recommencer");
            return;
        }

        this.point += this.step;
        if (this.round === LAST_ROUND) {
            this.showMessage(`Bravo, vous avez terminé les ${LAST_ROUND} niveaux avec ${this.point} points !`, "won");
            this.next = () => this.start();
            this.showNext("Rejouer");
        } else {
            this.showMessage("Gagné !", "won");
            this.next = () => { this.round++; this.startRound(); };
            this.showNext("Continuer");
        }
        this.showInfos();
    }

    showNext(label) {
        this.nextButton.textContent = label;
        this.nextButton.hidden = false;
        this.nextButton.focus();
    }

    showMessage(text, status = "") {
        this.message.textContent = text;
        this.message.className = status;
    }

    showInfos() {
        document.querySelector("#points").textContent = this.point;
        document.querySelector("#round").textContent = `${this.round} / ${LAST_ROUND}`;
        document.querySelector("#jokerStock").textContent = this.jokers;
        for (const card of this.cards) {
            card.find(".joker").hidden = this.jokers === 0 || card.isYearVisible;
        }
    }
}
