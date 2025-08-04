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
    }

}
