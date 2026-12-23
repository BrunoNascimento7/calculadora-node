const { somar, subtrair, multiplicar, dividir, potencia } = require('./operacoes');
const operacao = process.argv[2];
const a = Number(process.argv[3]);
const b = Number(process.argv[4]);


try{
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
    throw new Error("Função não disponível!");
}
} catch (erro){
    console.error('Erro:', erro.message);
    process.exit(1);
}