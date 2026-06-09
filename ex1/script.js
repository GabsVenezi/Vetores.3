let idades = [];
let contador = 0;
let maiorIdade = 0; 
let posicaoMaior = 0;

do {
    idades[contador] = Number(prompt(`Digite a idade da ${contador + 1}ª pessoa:`));
    contador++;
} while (contador < 4);

for (let number = 0; number < 4; number++) { 
    if (idades[number] > maiorIdade) {
        maiorIdade = idades[number];
        posicaoMaior = number;
    }
}

alert(`A maior idade foi: ${maiorIdade} anos.` +
`Ela está na ${posicaoMaior + 1}ª posição.`);