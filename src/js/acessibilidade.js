const botaoDim = document.getElementById('botao-dim-fonte');
const botaoReset = document.getElementById('botao-reset-fonte');
const botaoAum = document.getElementById('botao-aum-fonte');
const botaoContraste = document.getElementById('botao-alto-contraste');

const TAMANHOS_FONTE = [90, 100, 110, 120];
const CHAVE_FONTE = 'direitosEmDia_tamanhoFonte';
const CHAVE_CONTRASTE = 'direitosEmDia_altoContraste';

let tamanhoAtual = Number(localStorage.getItem(CHAVE_FONTE)) || 100;
let contrasteAtivo = localStorage.getItem(CHAVE_CONTRASTE) === 'true';

function aplicarTamanhoFonte(percentual) {
    tamanhoAtual = percentual;
    document.documentElement.style.fontSize = `${percentual}%`;
    localStorage.setItem(CHAVE_FONTE, String(percentual));
}

function aplicarAltoContraste(ativo) {
    contrasteAtivo = ativo;
    document.documentElement.classList.toggle('alto-contraste', ativo);
    localStorage.setItem(CHAVE_CONTRASTE, String(ativo));

    if (botaoContraste) {
        botaoContraste.setAttribute('aria-pressed', String(ativo));
    }
}

// salvar as preferências do usuário
aplicarTamanhoFonte(tamanhoAtual);
aplicarAltoContraste(contrasteAtivo);

if (botaoDim) {
    botaoDim.addEventListener('click', () => {
        const indiceAtual = TAMANHOS_FONTE.indexOf(tamanhoAtual);
        if (indiceAtual > 0) {
            aplicarTamanhoFonte(TAMANHOS_FONTE[indiceAtual - 1]);
        }
    });
}

if (botaoReset) {
    botaoReset.addEventListener('click', () => {
        aplicarTamanhoFonte(100);
    });
}

if (botaoAum) {
    botaoAum.addEventListener('click', () => {
        const indiceAtual = TAMANHOS_FONTE.indexOf(tamanhoAtual);
        if (indiceAtual === -1) {
            aplicarTamanhoFonte(110);
        } else if (indiceAtual < TAMANHOS_FONTE.length - 1) {
            aplicarTamanhoFonte(TAMANHOS_FONTE[indiceAtual + 1]);
        }
    });
}

if (botaoContraste) {
    botaoContraste.addEventListener('click', () => {
        aplicarAltoContraste(!contrasteAtivo);
    });
}