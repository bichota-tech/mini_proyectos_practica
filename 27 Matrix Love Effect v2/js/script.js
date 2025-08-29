const canvas = document.getElementById("matrixCanvas");
const ctx = canvas.getContext("2d");
let speed = 10;
let message = "I LOVE YOU";
let color = "#ff69b4";

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let fontSize = 14;
let columns = canvas.width / fontSize;
let drops = Array.from({ length: columns }).fill(1);

// Arreglo para partículas de explosión
let explosions = [];

// CONTROLES
document.getElementById("speedControl").addEventListener("input", (e) => {
    speed = parseInt(e.target.value);
});

document.getElementById("colorPicker").addEventListener("input", (e) => {
    color = e.target.value;
});

document.getElementById("textInput").addEventListener("input", (e) => {
    message = e.target.value;
});

// EXPLOSIONES AL CLIC
canvas.addEventListener("click", (e) => {
    const x = e.clientX;
    const y = e.clientY;
    explosion(x, y);
});

function explosion(x, y) {
    const parts = 20;
    for (let i = 0; i < parts; i++) {
        const angle = (Math.PI * 2 * i) / parts;
        const speedPart = 2 + Math.random() * 5; // velocidad aleatoria
        const dx = Math.cos(angle) * speedPart;
        const dy = Math.sin(angle) * speedPart;
        const life = 20 + Math.floor(Math.random() * 20); // vida aleatoria más corta
        explosions.push({
            x, y,
            dx, dy,
            life,
            maxLife: life,
            size: 16 + Math.random() * 24, // tamaño aleatorio
        });
    }
}

function drawExplosions() {
    for (let i = explosions.length - 1; i >= 0; i--) {
        const p = explosions[i];
        // Opacidad varía con la vida, pero el tamaño es fijo
        const fade = p.life / p.maxLife;
        const alpha = Math.max(0, Math.sin(fade * Math.PI));
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.font = `bold ${fontSize}px Arial`; // tamaño fijo
        ctx.shadowColor = color;
        ctx.shadowBlur = 20 + Math.random() * 20; // resplandor aleatorio
        ctx.fillStyle = color;
        ctx.fillText(message, p.x, p.y);
        ctx.restore();
        // Actualiza posición y vida
        p.x += p.dx;
        p.y += p.dy;
        p.life--;
        if (p.life <= 0) explosions.splice(i, 1);
    }
}

function draw() {
    ctx.fillStyle = "rgba(0, 0, 0, 0.15)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = color;
    ctx.font = `${fontSize}px Arial`;

    for (let i = 0; i < drops.length; i++) {
        const text = message;
        ctx.fillText(text, i * fontSize, drops[i] * fontSize);
        if (drops[i] * fontSize > canvas.height || Math.random() > 0.95) {
            drops[i] = 0;
        }
        drops[i]++;
    }

    // Dibuja las explosiones
    drawExplosions();
}

function animate() {
    setTimeout(() => {
        requestAnimationFrame(animate);
        draw();
    }, 1000 / speed);
}

animate();