

function openLetter() {
    document.getElementById("letter").scrollIntoView({
        behavior: "smooth"
    });
}

function openEnvelope() {

    const envelope = document.querySelector(".envelope");

    envelope.classList.toggle("opened");

    const hint = document.querySelector(".envelope-hint");

    if (envelope.classList.contains("opened")) {
        hint.textContent = "Your little letter is open ♡";
    } else {
        hint.textContent = "Click the envelope to open your letter";
    }

}


function blowCandles() {

    const flames = document.querySelectorAll(".flame");

    flames.forEach(function(flame) {
        flame.classList.add("off");
    });

    document.getElementById("cake-message").textContent =
        "Happy Belated Birthday! 🎂";

    document.getElementById("cake-description").textContent =
        "May all your little wishes come true. ♡";

    document.getElementById("blow-button").hidden = true;

    document.getElementById("relight-button").hidden = false;

    createConfetti();

}


function relightCandles() {

    const flames = document.querySelectorAll(".flame");

    flames.forEach(function(flame) {
        flame.classList.remove("off");
    });

    document.getElementById("cake-message").textContent =
        "Make a wish! 🌸";

    document.getElementById("cake-description").textContent =
        "Close your eyes and think of a wish.";

    document.getElementById("blow-button").hidden = false;

    document.getElementById("relight-button").hidden = true;

}


const flowerContainer = document.getElementById("flowers");

const flowerSymbols = ["🌸", "🌷", "✿", "❀", "♡"];

function createFlower() {

    const flower = document.createElement("span");

    flower.classList.add("floating-flower");

    flower.textContent =
        flowerSymbols[Math.floor(Math.random() * flowerSymbols.length)];

    flower.style.left = Math.random() * 100 + "vw";

    flower.style.fontSize =
        (Math.random() * 15 + 12) + "px";

    const duration = Math.random() * 5 + 6;

    flower.style.animationDuration = duration + "s";

    flowerContainer.appendChild(flower);

    setTimeout(function() {
        flower.remove();
    }, duration * 1000);

}

setInterval(createFlower, 1000);

function createConfetti() {

    const symbols = ["🌸", "💗", "✨", "🌷", "♡"];

    for (let i = 0; i < 45; i++) {

        const confetti = document.createElement("span");

        confetti.textContent =
            symbols[Math.floor(Math.random() * symbols.length)];

        confetti.style.position = "fixed";

        confetti.style.left = Math.random() * 100 + "vw";

        confetti.style.top = "-30px";

        confetti.style.fontSize =
            (Math.random() * 15 + 15) + "px";

        confetti.style.pointerEvents = "none";

        confetti.style.zIndex = "100";

        confetti.style.transition =
            "transform 3s ease, opacity 3s ease";

        document.body.appendChild(confetti);

        setTimeout(function() {

            confetti.style.transform =
                `translateY(${window.innerHeight + 100}px) rotate(${Math.random() * 720}deg)`;

            confetti.style.opacity = "0";

        }, 50);

        setTimeout(function() {
            confetti.remove();
        }, 3200);

    }

}
