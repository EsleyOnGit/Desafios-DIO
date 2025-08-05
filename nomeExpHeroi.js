/*
****categorias de nível*****
Se XP for menor do que 1.000 = Ferro
Se XP for entre 1.001 e 2.000 = Bronze
Se XP for entre 2.001 e 5.000 = Prata
Se XP for entre 5.001 e 7.000 = Ouro
Se XP for entre 7.001 e 8.000 = Platina
Se XP for entre 8.001 e 9.000 = Ascendente
Se XP for entre 9.001 e 10.000= Imortal
Se XP for maior ou igual a 10.001 = Radiante

****saida esperada*****
O Herói {nome} está no nível {Nível}
*/

//importar biblioteca readline para receber dados do terminal
import readline from'readline';
 const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
 })

 rl.question('Digite o nome do herói: ', (nome) => {
    // Solicita a experiência do herói
    rl.question('Digite a experiência do herói (número): ', (expInput) => {
        // Converte a entrada de experiência para número
        let exp = parseInt(expInput);

        // Verifica se a entrada de experiência é um número válido
        if (isNaN(exp)) {
            console.log("Por favor, digite um número válido para a experiência.");
            rl.close();
            return;
        }

        // Verifica o nível com base na experiência
        if (exp < 1000) {
            console.log(`O Herói ${nome} está no nível Ferro`);
        } else if (exp >= 1000 && exp <= 2000) {
            console.log(`O Herói ${nome} está no nível Bronze`);
        } else if (exp > 2000 && exp <= 5000) {
            console.log(`O Herói ${nome} está no nível Prata`);
        } else if (exp > 5000 && exp <= 7000) {
            console.log(`O Herói ${nome} está no nível Ouro`);
        } else if (exp > 7000 && exp <= 8000) {
            console.log(`O Herói ${nome} está no nível Platina`);
        } else if (exp > 8000 && exp <= 9000) {
            console.log(`O Herói ${nome} está no nível Ascendente`);
        } else if (exp > 9000 && exp <= 10000) {
            console.log(`O Herói ${nome} está no nível Imortal`);
        } else if (exp > 10000) {
            console.log(`O Herói ${nome} está no nível Radiante`);
        }

        // Fecha a interface de leitura
        rl.close();
    });
});