// Variable global para almacenar la lista de amigos.
let amigos = [];

// Función para agregar un amigo. La lógica aquí no cambia.
function agregar() {
    let amigoInput = document.getElementById('nombre-amigo');
    let listaHTML = document.getElementById('lista-amigos');
    let nombreAmigo = amigoInput.value.trim(); // .trim() elimina espacios en blanco al inicio y final

    // Validación de campo vacío
    if (nombreAmigo === '') {
        alert('Por favor, escribe un nombre válido.');
        return; 
    }

    // Validación para no permitir nombres duplicados (insensible a mayúsculas/minúsculas)
    if (amigos.map(a => a.toLowerCase()).includes(nombreAmigo.toLowerCase())) {
        alert('Este nombre ya ha sido agregado. Intenta con otro.');
        amigoInput.value = '';
        return;
    }

    // Agrega el amigo al array y actualiza la lista visible
    amigos.push(nombreAmigo);
    listaHTML.textContent = amigos.join(', ');
    amigoInput.value = '';
}

// **FUNCIÓN SORTEAR**
// Esta función selecciona un único ganador al azar de la lista.
function sortear() {
    // 1. VALIDAR LA CANTIDAD DE PARTICIPANTES
    // Se necesitan al menos 2 personas para un sorteo.
    if (amigos.length < 2) {
        alert('Debes agregar al menos 2 amigos para poder realizar el sorteo.');
        return;
    }
    
    // 2. GENERAR UN ÍNDICE ALEATORIO
    // Math.random() genera un número decimal entre 0 y 0.99...
    // Lo multiplicamos por el número de amigos para obtener un número en el rango [0, numero de amigos).
    // Math.floor() lo redondea hacia abajo al entero más cercano, dándonos un índice válido (de 0 a amigos.length - 1).
    const indiceAleatorio = Math.floor(Math.random() * amigos.length);

    // 3. SELECCIONAR EL GANADOR
    // Usamos el índice aleatorio para obtener el nombre del amigo en esa posición del array.
    const amigoSecreto = amigos[indiceAleatorio];

    // 4. MOSTRAR EL RESULTADO EN PANTALLA
    // Obtenemos el elemento del HTML donde mostraremos el resultado.
    const resultadoHTML = document.getElementById('resultado-sorteo');
    // Actualizamos su contenido para mostrar quién fue el amigo secreto sorteado.
    resultadoHTML.textContent = 'El amigo secreto secreto es: ' + amigoSecreto;
}

// Función para reiniciar el juego.
function reiniciar() {
    amigos = [];
    document.getElementById('lista-amigos').textContent = '';
    document.getElementById('resultado-sorteo').textContent = '';
    document.getElementById('nombre-amigo').value = '';
}
