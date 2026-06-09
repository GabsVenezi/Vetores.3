let nomes = [];
let alturas = [];
let contador = 0;
let continuar = "";

let maiorAltura = 0; 
let nomeMaior = "";
let menorAltura = 10;
let nomeMenor = "";

do {
    nomes[contador] = prompt(`Digite o nome da ${contador + 1}ª pessoa:`);
    alturas[contador] = Number(prompt(`Digite a altura de ${nomes[contador]}:`));
    contador++;
    
    continuar = prompt("Deseja continuar cadastrando? (S para Sim / N para Não)");
} while (continuar == "S"); 

for (let number = 0; number < contador; number++) {

    if (alturas[number] > maiorAltura) {
        maiorAltura = alturas[number];
        nomeMaior = nomes[number];
    }
    if (alturas[number] < menorAltura) {
        menorAltura = alturas[number];
        nomeMenor = nomes[number];
    }
}

alert(`Maior altura: ${maiorAltura}m e pertence a ${nomeMaior}.\n` +
`Menor altura: ${menorAltura}m e pertence a ${nomeMenor}.`);