const flowerBtn = document.getElementById("flowerBtn");
const envelope = document.getElementById("envelope");
const letter = document.getElementById("letter");

const emojiContainer = document.getElementById("emojiContainer");
const music = document.getElementById("bgMusic");

const emojis = ["🌸","🎓","✨","💖","🎉","🌷"];

function createEmoji(){

    const emoji = document.createElement("div");
    emoji.classList.add("emoji");

    emoji.innerText = emojis[Math.floor(Math.random() * emojis.length)];

    // ❌ center "no emoji zone"
    const letter = document.getElementById("letter");
    const rect = letter.getBoundingClientRect();

    const safeZoneLeft = rect.left;
    const safeZoneRight = rect.right;

    let x;

    // keep generating until it's OUTSIDE letter area
    do {
        x = Math.random() * window.innerWidth;
    } while (x > safeZoneLeft && x < safeZoneRight);

    emoji.style.left = x + "px";

    emoji.style.fontSize = (18 + Math.random() * 20) + "px";
    emoji.style.animationDuration = (3 + Math.random() * 3) + "s";

    document.getElementById("emojiContainer").appendChild(emoji);

    setTimeout(() => {
        emoji.remove();
    }, 6000);
}

flowerBtn.addEventListener("click", () => {

    envelope.classList.add("open");

    // show letter (fade in)
    setTimeout(() => {
        letter.classList.add("show");
    }, 800);

    // start emojis
    setInterval(createEmoji, 250);

    // Set volume (10%)
    music.volume = 0.1;

    // play music
    music.play();

    flowerBtn.disabled = true;
});