const enviarBtn = document.getElementById('enviar');
const limparBtn = document.getElementById('limpar');
const editarBtn = document.getElementById('editar');

const nomeInput = document.getElementById('nome');
const relatoInput = document.getElementById('relato');

const areaEscrita = document.getElementById('area-escrita');
const areaCarta = document.getElementById('area-carta');
const mensagemP = document.getElementById('mensagem');
const assinaturaP = document.getElementById('assinatura');

// Enviar a carta
enviarBtn.addEventListener('click', () => {
    const nome = nomeInput.value.trim();
    const relato = relatoInput.value.trim();

    if (!nome || !relato) {
        alert('Por favor, preencha seu nome e relato.');
        return;
    }

    mensagemP.textContent = relato;
    assinaturaP.textContent = `Assinado, ${nome}`;

    areaEscrita.style.display = 'none';
    areaCarta.style.display = 'block';

    nomeInput.value = '';
    relatoInput.value = '';
});

// Limpar campos
limparBtn.addEventListener('click', () => {
    nomeInput.value = '';
    relatoInput.value = '';
});

// Editar carta
editarBtn.addEventListener('click', () => {
    nomeInput.value = assinaturaP.textContent.replace('Assinado, ', '');
    relatoInput.value = mensagemP.textContent;

    areaCarta.style.display = 'none';
    areaEscrita.style.display = 'block';
});
