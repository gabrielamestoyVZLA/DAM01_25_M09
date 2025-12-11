/* ARCHIVO DE CONFIGURACIÓN
   Para añadir un ejercicio nuevo, copia un bloque entre llaves { ... },
   pon una coma al final del anterior y pégalo abajo.
*/

const listaEjercicios = [
    {
        titulo: "01. Hola Mundo",
        descripcion: "Mi primer script mostrando mensajes en consola y alertas.",
        etiquetas: ["Básico", "Alerts"],
        url: "ejercicio1/index.html" // La carpeta donde guardaste el ejercicio
    },
    {
        titulo: "02. Variables y Tipos",
        descripcion: "Aprendiendo a declarar let, const y tipos de datos primitivos.",
        etiquetas: ["Variables", "Lógica"],
        url: "ejercicio2/index.html"
    },
    {
        titulo: "03. Calculadora Simple",
        descripcion: "Operaciones matemáticas básicas interactuando con el DOM.",
        etiquetas: ["DOM", "Math"],
        url: "ejercicio3/index.html"
    },
    // --- COPIA DESDE AQUÍ PARA AÑADIR NUEVO ---
    {
        titulo: "04. Cambiador de Color",
        descripcion: "Un botón que cambia el fondo de la página aleatoriamente.",
        etiquetas: ["Eventos", "Funciones"],
        url: "ejercicio4/index.html"
    },
    // --- HASTA AQUÍ ---
];

// LÓGICA (No necesitas tocar esto, hace la magia solo)
const contenedor = document.getElementById('contenedor-ejercicios');

listaEjercicios.forEach((ejercicio, index) => {
    // Creamos el HTML de la tarjeta
    const card = document.createElement('article');
    card.classList.add('card');

    // Generamos las etiquetas (tags) dinámicamente
    let tagsHtml = '';
    ejercicio.etiquetas.forEach(tag => {
        tagsHtml += `<span class="tag">${tag}</span>`;
    });

    // Estructura interna de la tarjeta
    card.innerHTML = `
        <div class="card-number">#${index + 1}</div>
        <div class="card-content">
            <div class="tags-container">${tagsHtml}</div>
            <h3>${ejercicio.titulo}</h3>
            <p>${ejercicio.descripcion}</p>
            <a href="${ejercicio.url}" class="btn-code">
                <span>Ejecutar código</span>
                <span class="icon">▶</span>
            </a>
        </div>
        <div class="card-decoration">{ }</div>
    `;

    // Añadimos la tarjeta al contenedor
    contenedor.appendChild(card);
});