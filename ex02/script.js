let idadesGrupo = [];

for (let i = 0; i < 7; i++) {
    let idade = parseInt(prompt(`Digite a idade da ${i + 1}ª pessoa:`));
    idadesGrupo[i] = idade;
}

let posicoesMaiores25 = "";

for (let i = 0; i < 7; i++) {
    if (idadesGrupo[i] > 25) {
        posicoesMaiores25 = posicoesMaiores25 + i + " ";
    }
}

alert(`Idades: [${idadesGrupo}]. As posições com pessoas com mais de 25 anos são: ${posicoesMaiores25}`);