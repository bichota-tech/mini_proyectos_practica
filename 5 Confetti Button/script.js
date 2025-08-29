const button = document.getElementById('boton');
button.addEventListener('click', () => {
    confetti({
        particleCount: 50,
        spread: 90,
        origin: { y: 0.53 },
    });
});



