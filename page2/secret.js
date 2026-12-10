
const heartsContainer = document.getElementById("hearts");

const heartColors = [
    "❤️",
    "💕",
    "💗",
    "💖",
    "💜",
    "🩷",
    "💘"
];

function createHeart() {

    const heart = document.createElement("span");

    heart.classList.add("heart");

    heart.innerText =
        heartColors[
            Math.floor(Math.random() * heartColors.length)
        ];

    heart.style.left = Math.random() * 100 + "vw";

    heart.style.fontSize =
        (15 + Math.random() * 25) + "px";

    heart.style.animationDuration =
        (5 + Math.random() * 7) + "s";

    heartsContainer.appendChild(heart);

    setTimeout(function() {
        heart.remove();
    }, 12000);

}

setInterval(createHeart, 450);
