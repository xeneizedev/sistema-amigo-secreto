// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.

let amigos = [];

function agregarAmigo() {
    let amigoInput = document.getElementById('amigo');
    if(amigoInput.value === '') {
        alert('Por favor, inserte un nombre.');
    }
    else
    {
        amigos.push(amigoInput.value);
        amigoInput.value = '';
        
        actualizarListaAmigos();
    }
}

function actualizarListaAmigos() {
    let lista = document.getElementById('listaAmigos');
    lista.innerHTML = '';
    amigos.forEach(function(amigo) {
        let li = document.createElement('li');
        li.textContent = amigo;
        lista.appendChild(li);
    });
}

// Escribe una función que seleccione de manera aleatoria uno de los nombres almacenados en el array amigos. Usa Math.random() y Math.floor() para obtener un índice aleatorio.
function sortearAmigo() {
    if(amigos.length > 0) {
        let resultado = document.getElementById('resultado');
        // Selecciona un índice aleatorio entre 0 y la longitud del array amigos menos 1
        let indiceAleatorio = Math.floor(Math.random() * amigos.length);
        let amigoSeleccionado = amigos[indiceAleatorio];

        resultado.innerHTML = '';
        resultado.textContent = 'El amigo secreto es: ' + amigoSeleccionado;
    }
}
