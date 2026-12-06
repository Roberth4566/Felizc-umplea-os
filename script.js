
"use strict";

/* =========================================
   CUMPLEAÑOS DE NATHALY
   JAVASCRIPT PRINCIPAL
   PRESENTACIÓN Y CARTA DE SORPRESA
========================================= */


/* =========================================
   1. CONTENIDO DE LA CARTA
========================================= */

const dedicatoria =
    "Espero que este nuevo año de vida llegue acompañado de muchas alegrías, sueños y momentos que le hagan sonreír. Que nunca le falten motivos para sentirse orgullosa de la mujer que es, de todo lo que va logrando y de las personas que le recuerden lo valiosa que es. Espero que disfrute mucho su día y cada una de las cosas bonitas que la vida tiene preparadas para usted. ¡Que tenga un cumpleaños muy especial y muy bonito, así como usted! 🌷";

const firma = "Con mucho cariño 💗";

const mensajeFinal =
    "✨ Que nunca le falten motivos para sonreír. ✨";


/* =========================================
   2. CONFIGURACIÓN GENERAL
========================================= */

const configuracion = {
    velocidadEscritura: 32,
    intervaloFlores: 2600,
    cantidadDestellos: 8
};

const movimientoReducido = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;

let cartaAbierta = false;
let temporizadorEscritura = null;
let temporizadorFlores = null;


/* =========================================
   3. ELEMENTOS DEL DOCUMENTO
========================================= */

function obtenerElemento(id) {
    return document.getElementById(id);
}


/* =========================================
   4. ESCRITURA PROGRESIVA DE LA CARTA
========================================= */

function escribirMensaje() {

    const mensaje = obtenerElemento("mensaje");
    const firmaTexto = obtenerElemento("firma");
    const cierre = obtenerElemento("mensajeFinal");

    if (!mensaje || !firmaTexto) {
        return;
    }

    // Limpiar contenido
    mensaje.textContent = "";
    firmaTexto.textContent = "";

    if (cierre) {
        cierre.textContent = "";
        cierre.classList.remove("visible");
    }

    // Mostrar todo inmediatamente si se reduce el movimiento
    if (movimientoReducido) {

        mensaje.textContent = dedicatoria;
        firmaTexto.textContent = firma;

        mostrarMensajeFinal(cierre);

        return;
    }

    const caracteres = Array.from(dedicatoria);
    let posicion = 0;

    temporizadorEscritura = window.setInterval(() => {

        mensaje.textContent += caracteres[posicion];

        posicion++;

        // Finalizar cuando se complete el texto
        if (posicion >= caracteres.length) {

            window.clearInterval(temporizadorEscritura);
            temporizadorEscritura = null;

            firmaTexto.textContent = firma;

            mostrarMensajeFinal(cierre);
        }

    }, configuracion.velocidadEscritura);
}


/* =========================================
   5. MOSTRAR EL MENSAJE FINAL
========================================= */

function mostrarMensajeFinal(elemento) {

    if (!elemento) {
        return;
    }

    elemento.textContent = mensajeFinal;

    // Permitir que el navegador registre el contenido
    window.requestAnimationFrame(() => {
        elemento.classList.add("visible");
    });
}


/* =========================================
   6. ABRIR LA CARTA
========================================= */

function abrirCarta() {

    const carta = obtenerElemento("carta");
    const boton = obtenerElemento("botonSorpresa");

    if (!carta || !boton || cartaAbierta) {
        return;
    }

    cartaAbierta = true;

    // Mostrar la carta
    carta.hidden = false;

    carta.classList.add("carta-visible");

    // Cambiar el botón
    boton.disabled = true;
    boton.textContent = "Carta abierta 💗";

    boton.setAttribute("aria-expanded", "true");

    // Escribir dedicatoria
    escribirMensaje();

    // Desplazamiento suave
    window.setTimeout(() => {

        carta.scrollIntoView({
            behavior: movimientoReducido ? "auto" : "smooth",
            block: "start"
        });

    }, 200);
}


/* =========================================
   7. CREAR PÉTALOS FLOTANTES
========================================= */

function crearPetalo() {

    const contenedor = document.querySelector(
        ".decoraciones-flotantes"
    );

    if (!contenedor || movimientoReducido) {
        return;
    }

    const elementos = ["🌸", "🌷", "✧"];

    const petalo = document.createElement("span");

    petalo.classList.add("flor");

    petalo.textContent =
        elementos[Math.floor(Math.random() * elementos.length)];

    petalo.style.left = Math.random() * 100 + "%";

    petalo.style.fontSize =
        (13 + Math.random() * 9) + "px";

    const duracion = 8 + Math.random() * 5;

    petalo.style.animationDuration = duracion + "s";

    contenedor.appendChild(petalo);

    window.setTimeout(() => {
        petalo.remove();
    }, duracion * 1000);
}


/* =========================================
   8. CREAR DESTELLOS
========================================= */

function crearDestellos() {

    const contenedor = document.querySelector(
        ".decoraciones-flotantes"
    );

    if (!contenedor || movimientoReducido) {
        return;
    }

    // Evitar duplicados
    if (contenedor.querySelector(".destello")) {
        return;
    }

    for (
        let i = 0;
        i < configuracion.cantidadDestellos;
        i++
    ) {

        const destello = document.createElement("span");

        destello.classList.add("destello");

        destello.textContent = "✧";

        destello.style.left =
            Math.random() * 100 + "%";

        destello.style.top =
            Math.random() * 100 + "vh";

        destello.style.fontSize =
            (8 + Math.random() * 8) + "px";

        destello.style.animationDelay =
            Math.random() * 4 + "s";

        contenedor.appendChild(destello);
    }
}


/* =========================================
   9. INICIAR DECORACIONES
========================================= */

function iniciarDecoraciones() {

    if (movimientoReducido) {
        return;
    }

    crearDestellos();

    temporizadorFlores = window.setInterval(() => {

        crearPetalo();

    }, configuracion.intervaloFlores);
}


/* =========================================
   10. LIMPIAR TEMPORIZADORES
========================================= */

function limpiarTemporizadores() {

    if (temporizadorEscritura !== null) {

        window.clearInterval(temporizadorEscritura);

        temporizadorEscritura = null;
    }

    if (temporizadorFlores !== null) {

        window.clearInterval(temporizadorFlores);

        temporizadorFlores = null;
    }
}


/* =========================================
   11. INICIALIZAR LA PÁGINA
========================================= */

document.addEventListener("DOMContentLoaded", () => {

    // Activar efectos decorativos
    iniciarDecoraciones();

    // Configurar botón para abrir la carta
    const botonCarta = obtenerElemento("botonSorpresa");

    if (botonCarta) {

        botonCarta.addEventListener("click", abrirCarta);

        botonCarta.setAttribute("aria-expanded", "false");
    }

});


/* =========================================
   12. LIMPIEZA AL SALIR
========================================= */

window.addEventListener("pagehide", () => {

    limpiarTemporizadores();

});

