let idades = [];
let somaIdades = 0;

for (let i = 0; i < 8; i++) {
    let idadeDigitada = parseInt(prompt(`Digite a idade da ${i + 1}ª pessoa:`));
    idades[i] = idadeDigitada;
    somaIdades = somaIdades + idadeDigitada;
}

let mediaIdade = somaIdades / 8;

alert(`Idades cadastradas: [${idades}]. A média de idade das pessoas cadastradas é: ${mediaIdade} anos.`);
