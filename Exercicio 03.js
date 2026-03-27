// Dado um array de números, escreva um programa para contar quantos elementos únicos existem no array (sem duplicatas).
// push e includes, são usadas para adicionar elementos a um array e verificar se um elemento já existe no array.
// Cria um array com números inteiros.

const numeros = [1, 2, 2, 3, 3, 4, 5, 5]; // Array de números com duplicatas
const numerosUnicos = []; // array vazio, vai armazenar um elemento únicos que é o numero
const unicos = 0; // Variável para contar os números únicos

for (let i = 0; i < numeros.length; i++) {
    const elemento = numeros[i]; 
    if (!numerosUnicos.includes(numeros[i])) { //Verifica se o o numeros unicos ja esta ou nao no array de numeros unicos, e para inverter usa se a expressão boleana sigal é ! na frente
        numerosUnicos.push(numeros[i]); // Adiciona o elemento ao array de números únicos usando push
        
    }
}

//push para adicionar o elemento ao array de números únicos se ele não existir

numerosUnicos.length; // Exibe o número de elementos únicos no console
console.log("Números únicos: " + numerosUnicos); // Exibe os números únicos no console
console.log("Numeros unicos: " + numerosUnicos.length); // 5

