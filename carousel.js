const slider = document.getElementById('statsSlider');
const track = slider.querySelector('.slider-track');
const dotsContainer = document.querySelector('.slider-dots');
let cards = track.children;
let isPaused = false;

const visibleCards = 4;
let activeIndex = 0;

// Create dots
const totalDots = cards.length;
for (let i = 0; i < totalDots; i++) {
    const dot = document.createElement('span');
    if (i === 0) dot.classList.add('active');
    dotsContainer.appendChild(dot);
}

const dots = dotsContainer.children;

// Updated 
function updateActiveCard() {
    [...cards].forEach(card => card.classList.remove('active'));
    cards[Math.floor(visibleCards / 2)].classList.add('active');
}

function updateDots() {
    [...dots].forEach(dot => dot.classList.remove('active'));
    dots[activeIndex % totalDots].classList.add('active');
    updateActiveCard();
}
// Updated 

function slideForward() {
    if (isPaused) return;

    const cardWidth = cards[0].offsetWidth + 24;

    track.style.transform = `translateX(-${cardWidth}px)`;

    setTimeout(() => {
        track.appendChild(cards[0]); // move first → last
        track.style.transition = 'none';
        track.style.transform = 'translateX(0)';
        track.offsetHeight; // force repaint
        track.style.transition = 'transform 0.7s ease';

        activeIndex++;
        updateDots();
    }, 700);
}

let interval = setInterval(slideForward, 2500);

/* Pause on hover */
slider.addEventListener('mouseenter', () => isPaused = true);
slider.addEventListener('mouseleave', () => isPaused = false);

// Second Js started 
let startX = 0;
let endX = 0;

slider.addEventListener('touchstart', e => {
    startX = e.touches[0].clientX;
    isPaused = true;
});

slider.addEventListener('touchmove', e => {
    endX = e.touches[0].clientX;
});

slider.addEventListener('touchend', () => {
    const diff = startX - endX;

    if (diff > 50) slideForward(); // swipe left
    isPaused = false;
});