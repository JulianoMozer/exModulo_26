// Função de multiplicação que recebe dois números e retorna a multiplicação deles
function multiplicar(num1: number, num2: number): number {
  return num1 * num2;
}

// Função de saudação que recebe um nome e retorna "Olá " + nome
function saudacao(nome: string): string {
  return `Olá ${nome}`;
}

// Exemplos de uso para testar
console.log(multiplicar(5, 3));  // Saída esperada: 15
console.log(saudacao("João"));   // Saída esperada: Olá João