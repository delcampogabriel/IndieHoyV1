const slides = document.querySelectorAll(".hero-slide");
const indicators = document.querySelectorAll(".indicator");

let currentHero = 0;

function showHero(index) {

    slides.forEach(slide => slide.classList.remove("active"));
    indicators.forEach(indicator => indicator.classList.remove("active"));

    slides[index].classList.add("active");
    indicators[index].classList.add("active");
}

function nextHero() {

    currentHero++;

    if (currentHero >= slides.length) {
        currentHero = 0;
    }

    showHero(currentHero);
}

setInterval(nextHero, 5000);