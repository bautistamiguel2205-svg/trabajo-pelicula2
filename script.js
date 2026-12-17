

const curiosidades = [
    "La película reúne a tres generaciones de Spider-Man.",
    "Tom Holland interpreta a Peter Parker.",
    "Doctor Strange tiene un papel importante en la historia.",
    "La película se estrenó en diciembre de 2021."
];

let indice = 0;

function mostrarDato() {
    const texto = document.getElementById("curiosidad");

    texto.textContent = curiosidades[indice];

    indice++;

    if (indice >= curiosidades.length) {
        indice = 0;
    }
}


window.addEventListener("load", function() {
    console.log("Bienvenido a la página de Spider-Man");

    alert("¡Bienvenido al mundo de Spider-Man!");
});


window.addEventListener("scroll", function() {
    const encabezado = document.querySelector("header");

    if (window.scrollY > 50) {
        encabezado.style.background = "#750000";
    } else {
        encabezado.style.background = "#b50000";
    }
});


const titulo = document.querySelector(".contenido h2");

titulo.addEventListener("mouseover", function() {
    titulo.style.color = "white";
});

titulo.addEventListener("mouseout", function() {
    titulo.style.color = "#ff2424";
});
