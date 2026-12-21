# Título grande
## Subtítulo
- Item de lista
`código dentro de uma frase`
- Para um bloco de comando, 3 crases antes e depois:

```
node calculadora.js 10 5
```
# Calculadora Node

Calculadora de linha de comando feita em Node.js. Realiza as operações básicas, valida as entradas e tem testes automatizados.

## Requisitos

- Node.js 24 ou superior (testado com a v24.11.1)

## Como usar

### Sintaxe

```
node calculadora.js <operacao> <numero1> <numero2>
```

### Operações aceitas

`somar`, `subtrair`, `multiplicar`, `dividir` e `potencia`.

Os nomes devem ser digitados em letras minúsculas.

### Exemplos

```
node calculadora.js somar 10 5
```
Resultado: `15`

```
node calculadora.js dividir 60 3
```
Resultado: `20`

```
node calculadora.js potencia 2 3
```
Resultado: `8`

### Erros

Divisão por zero:

```
node calculadora.js dividir 10 0
```
Resultado: erro `Reveja os valores digitados`

Valor que não é número:

```
node calculadora.js somar abc 5
```
Resultado: erro `Digite um número válido!`

## Como rodar os testes

```
node --test
```

Resultado esperado: 6 testes passando.