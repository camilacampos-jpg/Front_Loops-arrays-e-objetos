// Cria um array com números inteiros - achar o maior numero do array
const numeros = [10, 5, 8, 20, 3];
let maior = 0;

// Loop que percorre cada elemento do array - 
for (let i = 0; i < numeros.length; i++) {

    // Verifica se o elemento atual é maior que a variável maior
    if (numeros[i] > maior) {
        maior = numeros[i];
    }
}

// Exibe o resultado final do maior número no console
console.log("o maior número é: " + maior); // 20


