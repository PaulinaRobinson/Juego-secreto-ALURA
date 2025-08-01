//se selecciona por nombre o por clase
//acciones=eventos, hacer clic, presionar teclas, pasar el cursos.
let numeroSecreto = 0;
let intentos = 0;
let listaNumerosSorteados = [];
let numeroMaximo = 5;
//console.log(numeroSecreto);


function asignarTextoElemento(elemento,texto){
    //para seleccionar un objeto en especifico de html
    let elementoHTML = document.querySelector(elemento);
    elementoHTML.innerHTML = texto;
    return;
}

function verificarIntento(){
    //let numeroDeUsuario = document.querySelector('input');
    //por si hay más inputs se puede buscar por id.
    let numeroDeUsuario = parseInt(document.getElementById('valorDeUsuario').value);
    console.log(`El número secreto es ${numeroSecreto}`);
    console.log(`El número de intentos actual es ${intentos}`);

    if (numeroDeUsuario === numeroSecreto){
        // intentos igual a 1, si se cumple ? vez si no : veces
        asignarTextoElemento('h1','¡Ganaste el juego!');
        asignarTextoElemento('p',`Acertaste el número en ${intentos} ${(intentos === 1) ? 'vez' : 'veces'}`);
        document.getElementById('reiniciar').removeAttribute('disabled');
    }
    else {
        // el usuario no acerto
        if (numeroDeUsuario > numeroSecreto){
            asignarTextoElemento('p',"El número secreto es menor");
        } else {
            asignarTextoElemento('p',"El número secreto es mayor");
        }
        intentos++;
        limpiarCaja();
    }
    return;
}

function limpiarCaja (){
    let valorCaja = document.querySelector('#valorDeUsuario');
    valorCaja.value = "";
    // document.querySelector('#valorDeUsuario').value = "";
}

function generarNumeroSecreto () {
    let numeroGenerado = Math.floor(Math.random()*numeroMaximo)+1;

    console.log(numeroGenerado);
    console.log(listaNumerosSorteados);

    //si ya sorteamos todos los numeros, mostrar un mensaje y cerrar el juego
    if (listaNumerosSorteados.length == numeroMaximo){
        asignarTextoElemento('p','Ya se sortearon todos los números posibles');
    } else {
        //Si numero generaado está incluido en la lista
        if (listaNumerosSorteados.includes(numeroGenerado)){
            return generarNumeroSecreto();
        } else {
            listaNumerosSorteados.push(numeroGenerado);
            return numeroGenerado;
        }
    }
}

function condicionesIniciales(){
    asignarTextoElemento('h1','Juego del número secreto :)');
    asignarTextoElemento('p',`Indica un número del 1 al ${numeroMaximo} para jugar`);


    numeroSecreto = generarNumeroSecreto();
    intentos = 1
}
function reiniciarJuego (){
    //limpiar caja
    limpiarCaja();
    // indicar mensaje de intervalo de numeros
    // generar el número aleatorio
    // iniciar el numero de intentos
    condicionesIniciales();
    // deshabilitar el boton de nuevo juego
    document.querySelector('#reiniciar').setAttribute('disabled',true);

}

condicionesIniciales();