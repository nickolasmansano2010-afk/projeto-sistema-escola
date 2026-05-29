// ============================================================
//                     SISTEMA ESCOLAR
// ============================================================

const MEDIA_APROVACAO = 6;
const LIMITE_FALTAS = 10;


const Mafer = {nome: 'mafer',
               notas: [9, 9, 8, 6],
               faltas: 0,
};
const Ana   = {nome: 'ana',
               notas: [7,7,9,10],
               faltas: 0,};
const Joana = {
               nome: 'joana',
               notas: [5,7,3,2,4],
               faltas: 0,
};
const Carol = {
               nome: 'carol',
               notas: [8,4, 9,7],
               faltas: 0,
};
const Bia   = {
               nome: 'bia',
               notas: [ 6, 5, 4, 6],
               faltas: 0,
};

// ---------- FUNÇÃO PARA CALCULAR MÉDIA ----------
function calcularMedia(notas) {
    let soma = 0;
    
    // Percorre o array, somando cada nota
    for (let i = 0; i < notas.length; i++) {
        soma += notas[i];
    }
    
    const media = soma / notas.length;
    return media;
}

// ---------- FUNÇÃO PARA VERIFICAR STATUS ----------
function verificarStatus(media, faltas) {
    if (faltas > LIMITE_FALTAS) {
        return 'REPROVADA POR FALTA';
    }
    if (media >= MEDIA_APROVACAO) {
        return 'APROVADA';
    } else {
        return 'REPROVADA POR NOTA';
    }
}

// ---------- FUNÇÃO PARA MOSTRAR BOLETIM ----------
function exibirBoletim(nome, notas, faltas) {
    const media = calcularMedia(notas);
    const status = verificarStatus(media, faltas);
    
    console.log('');
    console.log('====================================');
    console.log('Aluna: ' + nome);
    
    // Para mostrar as notas separadas por |, percorremos o array
    let textoNotas = '';
    for (let i = 0; i < notas.length; i = i + 1) {
        textoNotas = textoNotas + notas[i];
        
        // Se não for a última nota, adiciona " | "
        if (i < notas.length - 1) {
            textoNotas = textoNotas + ' | ';
        }
    }
    console.log('Notas: ' + textoNotas);
    
    console.log('Media: ' + media);
    console.log('Faltas: ' + faltas + ' / ' + LIMITE_FALTAS);
    console.log('Status: ' + status);
    console.log('====================================');
}



// ---------- PRIMEIROS BOLETINS ----------
exibirBoletim('Mafer', Mafer.notas, Mafer.faltas);
exibirBoletim('Ana',   Ana.notas,   Ana.faltas);
exibirBoletim('Joana', Joana.notas, Joana.faltas);
exibirBoletim('Carol', Carol.notas, Carol.faltas);
exibirBoletim('Bia',   Bia.notas,   Bia.faltas);


// ---------- ADICIONAR FALTA AUTOMATICAMENTE ----------
function adicionarFalta(aluna) {
    aluna.faltas = aluna.faltas + 1;
    console.log('');
    console.log('Falta adicionada para ' + aluna.nome);
    console.log('Total de faltas: ' + aluna.faltas);
    
    if (aluna.faltas > LIMITE_FALTAS) {
        console.log('ATENCAO: ' + aluna.nome + ' ultrapassou o limite de faltas!');
    }
}


// ---------- SIMULANDO ADICIONAR FALTAS ----------
console.log('');
console.log('>>> ADICIONANDO FALTAS...');

adicionarFalta(Mafer);
adicionarFalta(Mafer);
adicionarFalta(Mafer);
adicionarFalta(Mafer);
adicionarFalta(Mafer);
adicionarFalta(Mafer);
adicionarFalta(Mafer);
adicionarFalta(Mafer);

adicionarFalta(Ana);

adicionarFalta(Carol);

for (let i = 0; i < 5; i++) {
    adicionarFalta(Joana);
    
}

// ---------- BOLETINS ATUALIZADOS ----------
let boletimAtualizado = `>>> BOLETIM ATUALIZADO DA`;

console.log('');
console.log(boletimAtualizado + ' MAFER:');
exibirBoletim('Mafer', Mafer.notas, Mafer.faltas);

console.log('');
console.log(boletimAtualizado + ' ANA:');
exibirBoletim('Ana', Ana.notas, Ana.faltas);

console.log('');
console.log(boletimAtualizado + ' BIA:');
exibirBoletim('Bia', Bia.notas, Bia.faltas);

console.log('');
console.log(boletimAtualizado + ' JOANA:');
exibirBoletim('Joana', Joana.notas, Joana.faltas);

console.log('');
console.log(boletimAtualizado + ' CAROL:');
exibirBoletim('Carol', Carol.notas, Carol.faltas);
