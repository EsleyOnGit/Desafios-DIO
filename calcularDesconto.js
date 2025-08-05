// Lê o valor total da compra e o código do cupom
let valorCompra = parseFloat(gets().trim());
let cupom = gets().trim();
//Se estiver usando um ambiente como o Beecrowd ou DIO, o gets() simula a entrada padrão. Se for rodar localmente no Node.js, substitua gets() por prompt-sync ou entradas manuais.
// Função para calcular o valor final com desconto
function calcularDesconto(v, c = '') {
  if (c === 'DESCONTO10') {
    v *= 0.90;
  } else if (c === 'DESCONTO20') {
    v *= 0.80;
  }
  
  // Imprime o valor final formatado com duas casas decimais
  console.log(`Valor final da compra: R$ ${v.toFixed(2)}`);
}

// Chama a função
calcularDesconto(valorCompra, cupom);
