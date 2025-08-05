/*
Calculadora de partidas Rankeadas
**O Que deve ser utilizado**

- Variáveis
- Operadores
- Laços de repetição
- Estruturas de decisões
- Funções

## Objetivo:

Crie uma função que recebe como parâmetro a quantidade de vitórias e derrotas de um jogador,
depois disso retorne o resultado para uma variável, o saldo de Rankeadas deve ser feito através do calculo (vitórias - derrotas)

Se vitórias for menor do que 10 = Ferro
Se vitórias for entre 11 e 20 = Bronze
Se vitórias for entre 21 e 50 = Prata
Se vitórias for entre 51 e 80 = Ouro
Se vitórias for entre 81 e 90 = Diamante
Se vitórias for entre 91 e 100= Lendário
Se vitórias for maior ou igual a 101 = Imortal

## Saída

Ao final deve se exibir uma mensagem:
"O Herói tem de saldo de **{saldoVitorias}** está no nível de **{nivel}**"
*/
function calculo(v, d){
    if(v === '' || v < 0){
        console.log("valor inválido!");
    }else {
        let resultado = v - d;

        if(resultado < 10){
            return message(resultado, 'ferro');
        }else if(resultado > 1 && resultado <=20){
            return message(resultado, 'Bronze');
        }else if(resultado >20 && resultado <= 50){
            return message(resultado, 'Prata');
        }else if(resultado > 50 && resultado <= 80){
            return message(resultado, 'Ouro');
        }else if(resultado >80 && resultado <= 90){
            return message(resultado, 'Diamante');
        } else if(resultado > 90 && resultado <= 100){
            return message(resultado, 'Lendário')
        }else{
            return message(resultado, 'Imortal')
        }
    }
}

function message (saldovitorias, nivel){
    console.log(`O Heroi tem saldo de ${saldovitorias} vitórias e está no nível ${nivel} `)
}

calculo(109, 50);