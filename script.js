// =========================
// MUSIC CONTROLS
// =========================

const musicBtn = document.getElementById("musicBtn");
const bgMusic = document.getElementById("bgMusic");

let isPlaying = false;

musicBtn.addEventListener("click", () => {

    if (!isPlaying) {
        bgMusic.play();
        musicBtn.innerHTML = "⏸ Pause Music";
        isPlaying = true;
    } else {
        bgMusic.pause();
        musicBtn.innerHTML = "🎵 Play Music";
        isPlaying = false;
    }

});

// =========================
// LOVE LETTER POPUP
// =========================

function openLetter() {
    document.getElementById("letterPopup").style.display = "block";
}

function closeLetter() {
    document.getElementById("letterPopup").style.display = "none";
}

window.addEventListener("click", function(e) {

    const popup = document.getElementById("letterPopup");

    if (e.target === popup) {
        popup.style.display = "none";
    }

});

// =========================
// RELATIONSHIP TIMER
// Since 5 June 2024
// =========================

function updateRelationshipTimer() {

    const startDate = new Date("June 5, 2024 00:00:00");

    const now = new Date();

    const difference = now - startDate;

    const days = Math.floor(
        difference / (1000 * 60 * 60 * 24)
    );

    const years = Math.floor(days / 365);

    const remainingDays = days % 365;

    const months = Math.floor(
        remainingDays / 30
    );

    const finalDays = remainingDays % 30;

    const hours = now.getHours();

    const minutes = now.getMinutes();

    const seconds = now.getSeconds();

    document.getElementById(
        "relationshipTimer"
    ).innerHTML = `
        ${years} Years ❤️
        ${months} Months ❤️
        ${finalDays} Days
        <br><br>
        ${hours}h :
        ${minutes}m :
        ${seconds}s
    `;
}

setInterval(updateRelationshipTimer, 1000);
updateRelationshipTimer();

// =========================
// PHOTO SLIDER
// =========================

const slides = document.querySelectorAll(".slide");

let currentSlide = 0;

function showSlide(index) {

    slides.forEach(slide => {
        slide.classList.remove("active");
    });

    slides[index].classList.add("active");
}

function nextSlide() {

    currentSlide++;

    if (currentSlide >= slides.length) {
        currentSlide = 0;
    }

    showSlide(currentSlide);
}

function previousSlide() {

    currentSlide--;

    if (currentSlide < 0) {
        currentSlide = slides.length - 1;
    }

    showSlide(currentSlide);
}

const nextBtn = document.querySelector(".next");
const prevBtn = document.querySelector(".prev");

if (nextBtn) {
    nextBtn.addEventListener(
        "click",
        nextSlide
    );
}

if (prevBtn) {
    prevBtn.addEventListener(
        "click",
        previousSlide
    );
}

// Auto slide every 4 seconds

setInterval(nextSlide, 4000);

// =========================
// SECRET HEART SURPRISE
// =========================

const secretHeart =
document.getElementById("secretHeart");

const secretMessage =
document.getElementById("secretMessage");

if (secretHeart) {

    secretHeart.addEventListener(
        "click",
        () => {

            if (
                secretMessage.style.display ===
                "block"
            ) {

                secretMessage.style.display =
                "none";

            } else {

                secretMessage.style.display =
                "block";

                createHeartExplosion();
            }
        }
    );
}

// =========================
// HEART EXPLOSION
// =========================

function createHeartExplosion() {

    for (let i = 0; i < 30; i++) {

        const heart =
        document.createElement("div");

        heart.innerHTML = "❤️";

        heart.style.position = "fixed";

        heart.style.left =
            window.innerWidth / 2 + "px";

        heart.style.top =
            window.innerHeight / 2 + "px";

        heart.style.fontSize =
            Math.random() * 25 + 15 + "px";

        heart.style.pointerEvents =
            "none";

        heart.style.zIndex = "9999";

        document.body.appendChild(heart);

        const x =
            (Math.random() - 0.5) * 600;

        const y =
            (Math.random() - 0.5) * 600;

        heart.animate(
            [
                {
                    transform:
                        "translate(0,0)",
                    opacity: 1
                },
                {
                    transform:
                        `translate(${x}px,${y}px)`,
                    opacity: 0
                }
            ],
            {
                duration: 2500
            }
        );

        setTimeout(() => {
            heart.remove();
        }, 2500);
    }
}

// =========================
// SPARKLE EFFECT
// =========================

const sparkleContainer =
document.getElementById("sparkles");

function createSparkle() {

    const sparkle =
    document.createElement("div");

    sparkle.style.position = "absolute";

    sparkle.style.width = "4px";
    sparkle.style.height = "4px";

    sparkle.style.borderRadius = "50%";

    sparkle.style.background = "white";

    sparkle.style.left =
        Math.random() * window.innerWidth + "px";

    sparkle.style.top =
        window.innerHeight + "px";

    sparkle.style.boxShadow =
        "0 0 15px white";

    sparkleContainer.appendChild(
        sparkle
    );

    const duration =
        Math.random() * 4000 + 3000;

    sparkle.animate(
        [
            {
                transform:
                    "translateY(0)",
                opacity: 0
            },
            {
                opacity: 1
            },
            {
                transform:
                    `translateY(-${window.innerHeight + 300}px)`,
                opacity: 0
            }
        ],
        {
            duration: duration
        }
    );

    setTimeout(() => {
        sparkle.remove();
    }, duration);
}

setInterval(createSparkle, 120);

// =========================
// HERO HEARTS
// =========================

function floatingHeart() {

    const heart =
    document.createElement("div");

    heart.innerHTML = "💖";

    heart.style.position = "fixed";

    heart.style.left =
        Math.random() * window.innerWidth + "px";

    heart.style.bottom = "-50px";

    heart.style.fontSize =
        Math.random() * 25 + 15 + "px";

    heart.style.pointerEvents =
        "none";

    heart.style.opacity = ".7";

    heart.style.zIndex = "2";

    document.body.appendChild(
        heart
    );

    heart.animate(
        [
            {
                transform:
                    "translateY(0)"
            },
            {
                transform:
                    `translateY(-${window.innerHeight + 300}px)`
            }
        ],
        {
            duration:
                Math.random() * 5000 + 5000
        }
    );

    setTimeout(() => {
        heart.remove();
    }, 10000);
}

setInterval(floatingHeart, 900);

// =========================
// WELCOME MESSAGE
// =========================

window.onload = () => {

    setTimeout(() => {

        alert(
`❤️ Welcome Minisha ❤️

This little website was made with love by your Motujii, Nikhil.

Whenever you feel sad, remember:

You are loved.
You are special.
You are beautiful.
And you mean the world to me.

Forever ❤️`
        );

    }, 1000);
};