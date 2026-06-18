const track = document.querySelector(".news-track");
const cards = document.querySelectorAll(".news-card");
const prevBtn = document.querySelector(".prev");
const nextBtn = document.querySelector(".next");

let currentIndex = 0;

function getVisibleCards() {
    return window.innerWidth <= 768 ? 1 : 3;
}

function updateCarousel() {
    const cardWidth = cards[0].getBoundingClientRect().width;
    const gap = 20; // mismo valor que el gap del CSS

    track.style.transform =
        `translateX(-${currentIndex * (cardWidth + gap)}px)`;
}

nextBtn.addEventListener("click", () => {
    const maxIndex = cards.length - getVisibleCards();

    if (currentIndex < maxIndex) {
        currentIndex++;
        updateCarousel();
    }
});

prevBtn.addEventListener("click", () => {
    if (currentIndex > 0) {
        currentIndex--;
        updateCarousel();
    }
});

window.addEventListener("resize", () => {
    // Si cambia el tamaño de pantalla, evitamos que el índice quede fuera de rango
    const maxIndex = cards.length - getVisibleCards();
    if (currentIndex > maxIndex) {
        currentIndex = maxIndex;
    }
    updateCarousel();
});

updateCarousel();