const POSTER_URL = "https://image.tmdb.org/t/p/w342";

/**
 * Une carte : face cachée au départ, puis un film
 */
class Card {
    constructor(movie, game) {
        this.movie = movie;
        this.game = game;
        this.isFlipped = false;
        this.isYearVisible = false;
        this.createElement();
    }

    createElement() {
        this.element = document.querySelector("#cardTemplate").content.firstElementChild.cloneNode(true);

        this.find(".cardBack").addEventListener("click", () => this.flip());
        this.find(".joker").addEventListener("click", () => this.game.useJoker(this));
        this.find(".left").addEventListener("click", event => this.move(-1, event.currentTarget));
        this.find(".right").addEventListener("click", event => this.move(1, event.currentTarget));
    }

    find(selector) {
        return this.element.querySelector(selector);
    }

    flip() {
        this.isFlipped = true;
        const { title, directors } = this.movie;

        // une couleur par film, calculée à partir de son identifiant
        this.element.style.setProperty("--hue", Number(this.movie.id.slice(1)) % 360);
        this.element.classList.add("flipped", "flipping");

        // on retire la classe à la fin, sinon l'animation recommence à chaque déplacement de la carte
        this.element.addEventListener("animationend", () => this.element.classList.remove("flipping"), { once: true });

        this.find(".title").textContent = title;
        this.find(".director").textContent = directors.length > 2
            ? directors[0] + " et autres"
            : directors.join(" et ");
        this.showPoster();
        this.find(".cardBack").hidden = true;
        this.find(".cardFront").hidden = false;
        this.find(".cardFront").focus();

        this.game.onFlip();
    }

    // sans affiche, ou si elle ne se charge pas, la carte garde son fond de couleur
    showPoster() {
        const path = FILMS[this.movie.id];
        if (!path) return;

        const poster = this.find(".poster");
        poster.addEventListener("load", () => this.element.classList.add("withPoster"));
        poster.src = POSTER_URL + path;
    }

    showYear() {
        this.isYearVisible = true;
        this.find(".year").textContent = this.movie.year;
        this.find(".joker").hidden = true;
    }

    // déplace la carte d'une place, avec les boutons
    move(direction, button) {
        const neighbour = direction < 0 ? this.element.previousElementSibling : this.element.nextElementSibling;
        if (!neighbour || !this.game.isSorting) return;

        if (direction < 0) neighbour.before(this.element);
        else neighbour.after(this.element);
        button.focus();
    }
}
