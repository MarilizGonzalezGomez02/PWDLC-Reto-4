const pantalla = document.getElementById('pantalla');
let operacionActual = '';
let reiniciarPantalla = false;


function agregar(valor) {
    if (reiniciarPantalla && !isNaN(valor)) {
        operacionActual = '';
    }
    reiniciarPantalla = false;

    if (operacionActual === '0' && !isNaN(valor)) {
        operacionActual = valor;
    } else {
        // Nota: al usar += la función se encuentra preparada para recibir el punto decimal el intrgarlo en las operaciones a realizar. Si la línea 40 está comentada, no pasa nada ni se afecta su funcionamiento.
        operacionActual += valor;
    }
    
    actualizarPantalla();
}

function limpiar() {
    operacionActual = '0';
    actualizarPantalla();
}

function calcular() {
    try {
        let resultado = eval(operacionActual);

        if (resultado === Infinity || resultado === -Infinity) {
            operacionActual = 'Error';
        } else {
            //Nota: esta línea existe para dar el soporte a los resultados con decimales en caso de descomentar la línea 40 del archivo index.html
            operacionActual = Number(resultado.toFixed(4)).toString();
        }
    } catch (error) {
        operacionActual = 'Error';
    }
    
    actualizarPantalla();
    reiniciarPantalla = true;
}

function actualizarPantalla() {
    pantalla.value = operacionActual;
}