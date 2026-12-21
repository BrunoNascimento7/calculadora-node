function somar(a, b) {
    return a + b;
}

function subtrair(a, b){
    return a - b;
}

function multiplicar(a, b){
    return a * b;
}

function dividir(a, b){

    if(b === 0){
        throw new Error('Reveja os valores digitados');
    }    

    return a / b;
}

function potencia(a, b){
    return a ** b;
}


module.exports = {somar, subtrair, multiplicar, dividir, potencia};