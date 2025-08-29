document.addEventListener("DOMContentLoaded", () => {
    const audio = new Audio("./sound/click.wav");
    const buttons = document.querySelectorAll(".btn");

    buttons.forEach(button => {
        button.addEventListener("click", () => {
            audio.currentTime = 0; // Reinicia el audio
            audio.play();
        });
    });
});
