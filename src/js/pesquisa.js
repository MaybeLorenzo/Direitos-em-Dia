const campoPesquisa = document.getElementById('pesquisa');
const botaoBusca = document.getElementById('botao-busca');
const cards = document.querySelectorAll('.card-direito');
const msgNaoEncontrado = document.getElementById('nao-encontrado');
const secaoDireitos = document.getElementById('lista-direitos');

// Correção de texto para a busca

function padronizarTexto(texto) {
    return texto
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '');
}

function filtrarDireito() {
    const termo = padronizarTexto(campoPesquisa.value.trim());
    let encontrados = 0;

    cards.forEach((card) => {
        const conteudoCard = padronizarTexto(card.textContent);
        const tags = padronizarTexto(card.getAttribute('data-tags') || '');

        if (conteudoCard.includes(termo) || tags.includes(termo)) {
            card.style.display = 'flex';
            encontrados++;
        } else {
            card.style.display = 'none';
        }
    });
    
    if (encontrados === 0) {
        msgNaoEncontrado.classList.remove('hidden');
    } else {
        msgNaoEncontrado.classList.add('hidden');
    }
}

// Filtro pro que o usuário digita
campoPesquisa.addEventListener('input', filtrarDireito);

// Isso vai fazer com que o site role até o resultado se ele for encontrado
botaoBusca.addEventListener('click', () => {
    filtrarDireito();
    secaoDireitos.scrollIntoView({behavior: 'smooth', block: 'start'});
});

campoPesquisa.addEventListener('keydown', (evento) => {
    if (evento.key === 'Enter') {
        evento.preventDefault();
        filtrarDireito();
        secaoDireitos.scrollIntoView({behavior: 'smooth', block: 'start'});
    }
});