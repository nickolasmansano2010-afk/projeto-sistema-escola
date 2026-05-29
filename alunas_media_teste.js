const faltas = 0;

function somarMediaAluna(notaPrimeiroBi, notaSegundoBi) {
    return (notaPrimeiroBi + notaSegundoBi) / 2;
}

function exibirInfoAluno(aluna, nota1, nota2) {
    const media = somarMediaAluna(nota1, nota2);
    
    let status;
    
    if (media >= 6 && !faltas) {
        status = 'aprovado';
    } else {
        status = 'reprovado';
    }
    
    console.log(`Aluno: ${aluna}, 1º Bi: ${nota1}, 2º Bi: ${nota2}, Média: ${media}, Status: ${status}`);
}

exibirInfoAluno('Mafer', 7, 9);
exibirInfoAluno('Ana',   9, 8);
exibirInfoAluno('pedro', 8, 6);
