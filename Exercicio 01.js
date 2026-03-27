// Cria um array com números de 1 a 5 O array começa com [ e  termina c]
// sõ 5 elementos, separados por vírgula no array, cada elemento é um número inteiro
const numeros = [10, 20, 30, 40, 50];

// Inicializa a variável resultado com 0 para armazenar a soma 
let resultado = 0;

// Loop for - a cada iteração, percorre cada elemento do array
// O i começa com 0 e vai até o tamanho do array -1, ou seja, até o último elemento
// A condição i < numeros.length verifica se há mais elementos
// O i++ incrementa o contador em 1 a cada iteração
for (let i = 0; i < numeros.length; i++) {
    console.log("O número atual é: " + numeros[i]); // Exibe o número atual no console
    
    // Acumula a soma de todos os elementos
    resultado += numeros[i];
}

// Exibe o resultado final no console
console.log("O resultado é: " + resultado); // 150