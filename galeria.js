/*====================================================*
=              GALERÍA MARY CROCHET                  =
*====================================================*/


// ==================================================
// OBTENER CATEGORÍA DE LA URL
// ==================================================

const parametros = new URLSearchParams(window.location.search);

const categoria = parametros.get("categoria");


// ==================================================
// ELEMENTOS DE LA PÁGINA
// ==================================================

const tituloGaleria = document.getElementById("titulo-galeria");

const galeria = document.getElementById("galeria-productos");


// ==================================================
// BUSCAR PRODUCTO
// ==================================================

let producto = null;


if (categoria) {

    const claveEncontrada = Object.keys(productos).find(function(clave) {

        return clave.toLowerCase() === categoria.toLowerCase();

    });


    if (claveEncontrada) {

        producto = productos[claveEncontrada];

    }

}


// ==================================================
// MOSTRAR LAS IMÁGENES
// ==================================================

if (producto) {


    tituloGaleria.textContent = producto.titulo;


   producto.imagenes.forEach(function(imagen, indice) {

    const tarjeta = document.createElement("div");

    tarjeta.classList.add("tarjeta-galeria");

    const imagenElemento = document.createElement("img");

    imagenElemento.src = imagen;

    imagenElemento.alt = producto.titulo;

    imagenElemento.classList.add("imagen-galeria");

    tarjeta.appendChild(imagenElemento);


// ==========================================
// CONSULTAR MODELO POR WHATSAPP
// ==========================================

// Número del modelo
const numeroModelo = String(indice + 1).padStart(2, "0");

// Identificar el nombre del diseño
const nombreDiseno = imagen
    .split("/")
    .pop()
    .replace(/\.[^.]+$/, "");

// Enlace directo a la fotografía
const enlaceImagen = new URL(
    imagen,
    "https://marycrochet.com.ar/"
).href;

// Contenedor de la consulta
const consulta = document.createElement("div");

consulta.classList.add("consulta-modelo");

// Etiqueta con el número del modelo
const etiquetaModelo = document.createElement("span");

etiquetaModelo.classList.add("numero-modelo");

etiquetaModelo.textContent = "Modelo " + numeroModelo;

// Mensaje personalizado de WhatsApp
const mensaje = `Hola Mary 💕
Me encantó uno de tus diseños de crochet.

🧶 Categoría: ${producto.titulo}
✨ Modelo: ${numeroModelo}
📌 Diseño: ${nombreDiseno}

Quisiera consultar el precio y si se puede personalizar en otros colores o medidas.

Este es el modelo que me gustó:
${enlaceImagen}`;

const numero = "5493757462911";

// Crear el botón
const botonConsultar = document.createElement("a");

botonConsultar.classList.add("boton-consultar-modelo");

botonConsultar.href =
    `https://wa.me/${numero}?text=${encodeURIComponent(mensaje)}`;

botonConsultar.target = "_blank";

botonConsultar.rel = "noopener noreferrer";

botonConsultar.textContent = "💬 Consultar modelo";

// Agregar los elementos a la tarjeta
consulta.appendChild(etiquetaModelo);

consulta.appendChild(botonConsultar);

tarjeta.appendChild(consulta);


    galeria.appendChild(tarjeta);


    setTimeout(function() {

    tarjeta.classList.add("mostrar-galeria");

}, 200 + indice * 180);

});


} else {


    tituloGaleria.textContent = "Diseños";


    galeria.innerHTML = `
        <p>No encontramos diseños para esta categoría.</p>
    `;


}


// ==================================================
// VISOR DE IMÁGENES
// ==================================================

const visorImagen = document.getElementById("visor-imagen");

const imagenAmpliada = document.getElementById("imagen-ampliada");

const cerrarImagen = document.getElementById("cerrar-imagen");


// ==================================================
// ABRIR IMAGEN
// ==================================================

galeria.addEventListener("click", function(evento) {

    const imagen = evento.target.closest(".imagen-galeria");

    if (!imagen) {
        return;
    }

    imagenAmpliada.src = imagen.src;

    imagenAmpliada.alt = imagen.alt;

    visorImagen.classList.add("activo");

});


// ==================================================
// CERRAR CON X
// ==================================================

cerrarImagen.addEventListener("click", function() {

    visorImagen.classList.remove("activo");

});


// ==================================================
// CERRAR TOCANDO EL FONDO
// ==================================================

visorImagen.addEventListener("click", function(evento) {

    if (evento.target === visorImagen) {

        visorImagen.classList.remove("activo");

    }

});


// ==================================================
// CERRAR CON ESC
// ==================================================

document.addEventListener("keydown", function(evento) {

    if (evento.key === "Escape") {

        visorImagen.classList.remove("activo");

    }

});