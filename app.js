// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.
// Array para almacenar los nombres de los amigos
let listaAmigos = [];

// Función para agregar un amigo a la lista
function agregarAmigo() {
  const input = document.getElementById("amigo");
  const nombre = input.value.trim();

  // Validar que el campo no esté vacío
  if (nombre === "") {
    alert("Por favor, escribe un nombre");
    return;
  }

  // Validar que el nombre no esté duplicado
  if (listaAmigos.includes(nombre)) {
    alert("Este nombre ya está en la lista");
    input.value = "";
    return;
  }

  // Agregar el nombre al array
  listaAmigos.push(nombre);

  // Limpiar el input
  input.value = "";

  // Actualizar la lista visual
  actualizarListaAmigos();

  // Enfocar el input para seguir escribiendo
  input.focus();
}

// Función para actualizar la lista visual de amigos
function actualizarListaAmigos() {
  const lista = document.getElementById("listaAmigos");
  const resultado = document.getElementById("resultado");

  // Limpiar la lista anterior
  lista.innerHTML = "";
  resultado.innerHTML = "";

  // Crear elementos de lista para cada amigo
  listaAmigos.forEach((amigo, index) => {
    const li = document.createElement("li");
    li.textContent = amigo;
    li.className = "list-item";

    // Botón para eliminar el amigo
    const botonEliminar = document.createElement("button");
    botonEliminar.textContent = "×";
    botonEliminar.className = "delete-button";
    botonEliminar.onclick = () => eliminarAmigo(index);
    botonEliminar.setAttribute("aria-label", `Eliminar a ${amigo}`);

    li.appendChild(botonEliminar);
    lista.appendChild(li);
  });
}

// Función para eliminar un amigo de la lista
function eliminarAmigo(index) {
  listaAmigos.splice(index, 1);
  actualizarListaAmigos();
}

// Función para sortear un amigo secreto
function sortearAmigo() {
  const resultado = document.getElementById("resultado");

  // Validar que haya al menos 2 amigos en la lista
  if (listaAmigos.length < 2) {
    resultado.innerHTML =
      '<li class="error-message">Necesitas al menos 2 amigos para hacer el sorteo</li>';
    return;
  }

  // Limpiar resultado anterior
  resultado.innerHTML = "";

  // Realizar el sorteo
  const indiceAleatorio = Math.floor(Math.random() * listaAmigos.length);
  const amigoSecreto = listaAmigos[indiceAleatorio];

  // Mostrar el resultado con animación
  const li = document.createElement("li");
  li.className = "result-item";
  li.textContent = `🎁 ¡${amigoSecreto} es tu amigo secreto! 🎁`;
  li.setAttribute("aria-live", "polite");

  resultado.appendChild(li);

  // Opcional: reproducir un sonido de sorpresa (puedes agregar un archivo de audio)
  // new Audio('assets/sorpresa.mp3').play().catch(() => {});
}

// Función para manejar la tecla Enter en el input
document.addEventListener("DOMContentLoaded", function () {
  const input = document.getElementById("amigo");

  input.addEventListener("keypress", function (event) {
    if (event.key === "Enter") {
      agregarAmigo();
    }
  });
});

// Función para reiniciar la lista (opcional - puedes agregar un botón para esto)
function reiniciarLista() {
  listaAmigos = [];
  actualizarListaAmigos();
  document.getElementById("resultado").innerHTML = "";
}
