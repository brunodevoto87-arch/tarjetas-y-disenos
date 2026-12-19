const sobre = document.getElementById("sobre");
const pista = document.getElementById("pista");

function lanzarEstrellas() {
    const rect = sobre.getBoundingClientRect();
    const origenX = rect.left + rect.width / 2;
    const origenY = rect.top + rect.height / 2;
    const simbolos = ["✦", "✧", "⋆", "★"];
    const colores = ["#f0d78c", "#fff3c4", "#d4af5f"];

    for (let i = 0; i < 18; i++) {
        const estrella = document.createElement("span");
        estrella.className = "estrella-particula";
        estrella.textContent = simbolos[Math.floor(Math.random() * simbolos.length)];
        estrella.style.color = colores[Math.floor(Math.random() * colores.length)];
        
        // Posición inicial en el centro del sobre.
        estrella.style.left = `${origenX}px`;
        estrella.style.top = `${origenY}px`;
        estrella.style.fontSize = `${0.8 + Math.random() * 0.9}rem`;

        // Dirección aleatoria (hacia arriba y los costados).
        const angulo = -Math.PI + Math.random() * Math.PI; // Abanico superior.
        const distancia = 90 + Math.random() * 140;
        const tx = Math.cos(angulo) * distancia;
        const ty = Math.sin(angulo) * distancia - 40;
        const rot = `${-90 + Math.random() * 180}deg`;

        estrella.style.setProperty("--tx", `${tx}px`);
        estrella.style.setProperty("--ty", `${ty}px`);
        estrella.style.setProperty("--rot", rot);

        document.body.appendChild(estrella);

        // Limpia el DOM cuando termina la animación.
        estrella.addEventListener("animationend", () => estrella.remove());
    }
}

function toggleSobre() {
    const estaAbierto = sobre.classList.toggle("abierto");
    sobre.setAttribute("aria-expanded", String(estaAbierto));
    sobre.setAttribute("aria-label", estaAbierto ? "Cerrar sobre" : "Abrir sobre");
    pista.textContent = estaAbierto
        ? "Hacé clic de nuevo para cerrarlo"
        : "Hacé clic en el sobre para abrirlo";

    if (estaAbierto) {
        // Espera un momento a que empiece a salir la tarjeta.
        setTimeout(lanzarEstrellas, 250);
    }
}
sobre.addEventListener("click", toggleSobre);
sobre.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        toggleSobre();
    }
});

