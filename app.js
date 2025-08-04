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
