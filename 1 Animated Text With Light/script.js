const texto = document.getElementById("texto");
const textoOriginal = texto.textContent;
texto.innerHTML = ""; // Limpia el contenido original

// Divide el texto en letras y envuélvelas en spans
textoOriginal.split("").forEach((letra, index) => {
    const span = document.createElement("span");
    span.textContent = letra;
    span.classList.add("letra");
    span.style.animationDelay = `${index * 0.08}s`; // Retraso secuencial

    // Si el carácter es un espacio, agrega un estilo especial
    if (letra === " ") {
        span.style.marginRight = "1rem"; // Ajusta el espaciado entre palabras
    }

    texto.appendChild(span);
});