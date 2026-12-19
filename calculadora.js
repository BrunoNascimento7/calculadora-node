function somar(a, b) {
    return a + b;
}
console.log(somar(2, 3));

function subtrair(a, b){
    return a - b;
}
console.log(subtrair(4, 2));

function multiplicar(a, b){
    return a * b;
}
console.log(multiplicar(5, 2));

function dividir(a, b){

    if(b == 0){
        throw new Error('Reveja os valores digitados');
    }    

    return a / b;
}
console.log(dividir(60, 0));