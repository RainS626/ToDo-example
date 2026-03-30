/**
 * Se definen las variables que usa el html para obtener informacion
 */
const input = document.getElementById("input-tarea"); 
const boton = document.getElementById("btn-agregar");
const lista = document.getElementById("lista-tareas");

/*
 * Funcion para el evento de hacer click, toma la tarea ingresada y la agrega a una lista
 */

boton.addEventListener("click", function() {
    const textoTarea = input.value;

    if (textoTarea === "") {
        alert("Escribe una tarea primero");
        return;
    }
    const nuevaTarea = document.createElement("li");
    const texto = document.createElement("span");
    texto.textContent = textoTarea;

    texto.addEventListener("click", function() {
        texto.classList.toggle("completada");
    });

    const botonEliminar = document.createElement("button");
    botonEliminar.textContent = "X";

    botonEliminar.addEventListener("click", function() {
        nuevaTarea.remove();
    });

    nuevaTarea.appendChild(texto);
    nuevaTarea.appendChild(botonEliminar);

    lista.appendChild(nuevaTarea);
    input.value = "";
});

input.addEventListener("keypress", function(event) {
    if (event.key === "Enter") {
        boton.click();
    }
});