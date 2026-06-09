let nomes = [];
let sexos = [];
let salarios = [];
let contador = 0;

do {
    nomes[contador] = prompt(`Digite o nome da ${contador + 1}ª pessoa:`);
    sexos[contador] = prompt(`Digite o sexo Masculino (M) ou Feminio (F):`);
    salarios[contador] = Number(prompt(`Digite o salário:`));
    contador++;
} while (contador < 5);

let resultado = "";

for (let number = 0; number < 5; number++) {
    if (sexos[number] == "F" && salarios[number] > 5000) {
        resultado = resultado + `Nome: ${nomes[number]} | Salário: R$ ${salarios[number]}`;
    }
}

alert("Mulheres que ganham mais de R$5000:" + resultado);