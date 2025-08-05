/*
# 3️⃣ Escrevendo as classes de um Jogo

**O Que deve ser utilizado**

- Variáveis
- Operadores
- Laços de repetição
- Estruturas de decisões
- Funções
- Classes e Objetos

## Objetivo:

Crie uma classe generica que represente um herói de uma aventura e que possua as seguintes propriedades:

- nome
- idade
- tipo (ex: guerreiro, mago, monge, ninja )

além disso, deve ter um método chamado atacar que deve atender os seguientes requisitos:

- exibir a mensagem: "o {tipo} atacou usando {ataque}")
- aonde o {tipo} deve ser concatenando o tipo que está na propriedade da classe
- e no {ataque} deve seguir uma descrição diferente conforme o tipo, seguindo a tabela abaixo:

se mago -> no ataque exibir (usou magia)
se guerreiro -> no ataque exibir (usou espada)
se monge -> no ataque exibir (usou artes marciais)
se ninja -> no ataque exibir (usou shuriken)

## Saída

Ao final deve se exibir uma mensagem:

- "o {tipo} atacou usando {ataque}"
  ex: mago atacou usando magia
  guerreiro atacou usando espada
 
*/

const Heros = {
  Guerreiro: "Guerreiro",
  Mago: "Mago", 
  Monge: "Monge", 
  Ninja: "Ninja",
  ataque: {
    Magia: "Magia",
    Espada: "Espada",
    ArtsMartials: "Artes Marciais",
    Shuriken: "Shurikens"
  }
}

class Pessoa {
  constructor(nome, idade, tipo) {
    this.nome = nome; 
    this.idade = idade; 
    this.tipo = tipo
  }
}

let heroi = new Pessoa("Carlos", 26, "Guerreiro");

function message(tipo, ataque){
  console.log(`O ${tipo} atacou usando ${ataque}`);
}

function info(){
  console.log(`[1] --> Atacar\n[2] --> Defender\n[0] --> Sair\n`);
}

function selectHero(){
  console.log("Selecione o herói para atacar:");
  console.log(`
    1 - ${Heros.Guerreiro}
    2 - ${Heros.Mago}
    3 - ${Heros.Monge}
    4 - ${Heros.Ninja}
  `);
}

message(Heros.Guerreiro, Heros.ataque.Espada);

/*
const readline = require('readline');

const Heros = {
  Guerreiro: "Guerreiro",
  Mago: "Mago",
  Monge: "Monge",
  Ninja: "Ninja",
  ataque: {
    Magia: "Magia",
    Espada: "Espada",
    ArtsMartials: "Artes Marciais",
    Shuriken: "Shurikens"
  }
};

class Pessoa {
  constructor(nome, idade, tipo) {
    this.nome = nome;
    this.idade = idade;
    this.tipo = tipo;
  }
}

function message(tipo, ataque) {
  console.log(`\nO ${tipo} atacou usando ${ataque}\n`);
}

function info() {
  console.log(`\n[1] --> Atacar
[2] --> Defender
[0] --> Sair`);
}

function selectHero() {
  console.log("\nSelecione o herói para atacar:");
  console.log(`1 - ${Heros.Guerreiro}
2 - ${Heros.Mago}
3 - ${Heros.Monge}
4 - ${Heros.Ninja}`);
}

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

async function perguntar(pergunta) {
  return new Promise(resolve => {
    rl.question(pergunta, resposta => {
      resolve(resposta);
    });
  });
}

async function main() {
  console.log("Bem-vindo ao jogo de Heróis!");

  const nome = await perguntar("Digite o nome do seu herói: ");
  const idade = await perguntar("Digite a idade do seu herói: ");

  selectHero();
  const tipoEscolhido = await perguntar("Digite o número do tipo de herói: ");

  let tipo, ataque;

  switch (tipoEscolhido) {
    case '1':
      tipo = Heros.Guerreiro;
      ataque = Heros.ataque.Espada;
      break;
    case '2':
      tipo = Heros.Mago;
      ataque = Heros.ataque.Magia;
      break;
    case '3':
      tipo = Heros.Monge;
      ataque = Heros.ataque.ArtsMartials;
      break;
    case '4':
      tipo = Heros.Ninja;
      ataque = Heros.ataque.Shuriken;
      break;
    default:
      console.log("Tipo inválido. Encerrando.");
      rl.close();
      return;
  }

  const heroi = new Pessoa(nome, idade, tipo);
  console.log(`\nHerói criado: ${heroi.nome}, ${heroi.idade} anos, tipo: ${heroi.tipo}`);

  let opcao;
  do {
    info();
    opcao = await perguntar("\nO que você deseja fazer? ");

    switch (opcao) {
      case '1':
        message(heroi.tipo, ataque);
        break;
      case '2':
        console.log(`\nO ${heroi.tipo} usou a defesa!\n`);
        break;
      case '0':
        console.log("\nSaindo do jogo...");
        break;
      default:
        console.log("\nOpção inválida!");
    }

  } while (opcao !== '0');

  rl.close();
}

main();
*/