/**
 * Permet de trier les éléments d'un conteneur en les faisant glisser,
 * à la souris comme au doigt.
 * @param {HTMLElement} container
 * @param {() => boolean} isEnabled dit si le tri est autorisé à cet instant
 */
function makeSortable(container, isEnabled) {
    let dragged = null;

    container.addEventListener("pointerdown", event => {
        const item = event.target.closest(".card");
        if (!item || !isEnabled() || event.button !== 0 || event.target.closest("button")) return;
        event.preventDefault();
        dragged = item;
        dragged.classList.add("dragged");
    });

    window.addEventListener("pointermove", event => {
        if (!dragged) return;

        const target = document.elementFromPoint(event.clientX, event.clientY)?.closest(".card");
        if (!target || target === dragged || target.parentElement !== container) return;

        // on attend d'avoir passé le milieu de la carte survolée, sinon les cartes clignotent
        const box = target.getBoundingClientRect();
        const items = [...container.children];
        const isSameRow = Math.abs(box.top - dragged.getBoundingClientRect().top) < box.height / 2;
        const isAfterMiddle = event.clientX > box.left + box.width / 2;

        if (items.indexOf(dragged) < items.indexOf(target)) {
            if (isAfterMiddle || !isSameRow) target.after(dragged);
        } else if (!isAfterMiddle || !isSameRow) {
            target.before(dragged);
        }
    });

    function drop() {
        dragged?.classList.remove("dragged");
        dragged = null;
    }
    window.addEventListener("pointerup", drop);
    window.addEventListener("pointercancel", drop);
}
