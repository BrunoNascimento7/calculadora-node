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

const operacao = process.argv[2];
const a = Number(process.argv[3]);
const b = Number(process.argv[4]);

if (Number.isNaN(a) || Number.isNaN(b)){
    throw new Error ("Digite um número válido!");
}

if(operacao === 'somar'){
    console.log(somar(a, b));
}
else if(operacao === 'subtrair'){
    console.log(subtrair(a, b));
}
else if(operacao === 'multiplicar'){
    console.log(multiplicar(a, b));
}
else if(operacao === 'dividir'){
    console.log(dividir(a, b));
}
else if(operacao === 'potencia'){
    console.log(potencia(a, b));
}
else{
    console.log("Função não disponível!");
}