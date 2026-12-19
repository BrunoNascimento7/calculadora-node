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

    if(b == 0){
        throw new Error('Reveja os valores digitados');
    }    

    return a / b;
}

const operacao = process.argv[2];
const a = Number(process.argv[3]);
const b = Number(process.argv[4]);

console.log(operacao, a, b);
console.log(typeof a);