document.addEventListener("click", (e) => {
    const emojis = ["💜", "❤️", "🧡", "💘", "💗", "💝", "💖"];

    for (let i = 0; i < 40; i++) {
        const emoji = document.createElement("div");
        emoji.classList.add("emoji");
        emoji.innerText = emojis[Math.floor(Math.random() * emojis.length)];

        const x = (Math.random() - 0.5) * 400 + "px";
        const y = (Math.random() - 0.5) * 400 + "px";
        const rotation = Math.random() * 360 + "deg";
        const duration = Math.random() * 0.5 + 0.6 + "s"; // Entre 0.5s y 1s

        emoji.style.setProperty("--x", x);
        emoji.style.setProperty("--y", y);
        emoji.style.setProperty("--rotation", rotation);
        emoji.style.setProperty("--duration", duration);

        emoji.style.left = `${e.clientX}px`;
        emoji.style.top = `${e.clientY}px`;

        document.body.appendChild(emoji);

        setTimeout(() => {
            emoji.remove();
        }, parseFloat(duration) * 1000); // Convertir duración a milisegundos
    }
});
