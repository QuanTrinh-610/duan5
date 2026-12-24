const tree = document.querySelector(".tree");

const colors = [
    "#ff1744",
    "#ffeb3b",
    "#00e5ff",
    "#e040fb",
    "#00ff66",
    "#ffffff"
];

// Tao den LED
function createLights() {
    document.querySelectorAll(".light").forEach(light => light.remove());

    for (let i = 0; i < 55; i++) {
        const light = document.createElement("div");

        light.className = "light";

        // Vi tri ngau nhien tren cay
        let y = 65 + Math.random() * 320;

        let maxWidth = Math.min(150, 35 + (y - 45) * 0.75);
        let x = 150 + (Math.random() - 0.5) * maxWidth * 2;

        light.style.left = x + "px";
        light.style.top = y + "px";

        light.style.color = colors[
            Math.floor(Math.random() * colors.length)
        ];

        light.style.background = "currentColor";

        light.style.animationDelay =
            Math.random() * 2 + "s";

        tree.appendChild(light);
    }
}

createLights();

// Nut doi mau den
document.getElementById("lightsBtn").addEventListener("click", () => {
    createLights();
});

// Hieu ung tuyet roi
const canvas = document.getElementById("snow");
const ctx = canvas.getContext("2d");

let width, height;

function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
}

window.addEventListener("resize", resize);
resize();

const snowflakes = [];

for (let i = 0; i < 130; i++) {
    snowflakes.push({
        x: Math.random() * width,
        y: Math.random() * height,
        size: Math.random() * 3 + 1,
        speed: Math.random() * 2 + 0.5,
        drift: Math.random() * 0.8 - 0.4
    });
}

function animateSnow() {
    ctx.clearRect(0, 0, width, height);

    ctx.fillStyle = "white";

    snowflakes.forEach(s => {
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
        ctx.fill();

        s.y += s.speed;
        s.x += s.drift;

        if (s.y > height) {
            s.y = -5;
            s.x = Math.random() * width;
        }

        if (s.x > width) s.x = 0;
        if (s.x < 0) s.x = width;
    });

    requestAnimationFrame(animateSnow);
}

animateSnow();
const shareBtn = document.getElementById("shareBtn");

shareBtn.addEventListener("click", async () => {
    const link = window.location.href;

    const message =
        "🎄 MERRY CHRISTMAS 2026! 🎄\n" +
        "Chúc bạn một mùa Giáng sinh an lành, " +
        "hạnh phúc và tràn ngập yêu thương!\n\n" +
        "Hãy ghé thăm website Noel của mình nhé:\n" +
        link;

    try {
        if (navigator.share) {
            await navigator.share({
                title: "Merry Christmas",
                text: message
            });
        } else {
            await navigator.clipboard.writeText(message);
            document.getElementById("shareMessage")
                .textContent = "Đã sao chép lời chúc và đường link!";
        }
    } catch (error) {
        if (error.name !== "AbortError") {
            document.getElementById("shareMessage")
                .textContent = "Không thể chia sẻ. Anh hãy thử lại nhé!";
        }
    }
});