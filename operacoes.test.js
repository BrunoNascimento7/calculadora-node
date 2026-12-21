const test = require('node:test');
const assert = require('node:assert');
const { somar, subtrair, multiplicar, dividir, potencia } = require('./operacoes');


test('somar 2 e 3 resulta em 5', () => {
    assert.strictEqual(somar(2, 3), 5);
});

test('subtrair 4 e 3 resulta em 1', () => {
    assert.strictEqual(subtrair(4, 3), 1);
});

test('multiplicar 5 e 3 resulta em 15', () => {
    assert.strictEqual(multiplicar(5, 3), 15);   
});

test('dividir 60 e 3 resulta em 20', () => {
    assert.strictEqual(dividir(60, 3), 20);
});

test('potencia de 2 e 3 resulta em 8', () => {
    assert.strictEqual(potencia(2, 3), 8);
});

test('dividir por zero lança um erro', () => {
    assert.throws(() => dividir(10, 0), {message: 'Reveja os valores digitados'});
})