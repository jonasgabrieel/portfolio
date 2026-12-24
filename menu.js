// ===== Menu no celular =====
const btnMenu = document.getElementById('btn-menu');
const menu = document.getElementById('menu');

function alternarMenu(abrir) {
    menu.classList.toggle('aberto', abrir);
    btnMenu.setAttribute('aria-expanded', abrir);
    btnMenu.textContent = abrir ? 'Fechar' : 'Menu';
}

btnMenu.addEventListener('click', () => alternarMenu(!menu.classList.contains('aberto')));
menu.addEventListener('click', (e) => { if (e.target.closest('a')) alternarMenu(false); });
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && menu.classList.contains('aberto')) {
        alternarMenu(false);
        btnMenu.focus();
    }
});

// ===== Destaca no menu a seção visível =====
const links = [...menu.querySelectorAll('a[href^="#"]')];
const observador = new IntersectionObserver((entradas) => {
    entradas.forEach((entrada) => {
        const link = links.find((a) => a.hash === '#' + entrada.target.id);
        if (link) link.classList.toggle('ativo', entrada.isIntersecting);
    });
}, { rootMargin: '-45% 0px -54% 0px' });
document.querySelectorAll('main section[id]').forEach((secao) => observador.observe(secao));

// ===== Animação do início (fica parada para quem pede menos movimento) =====
const semMovimento = matchMedia('(prefers-reduced-motion: reduce)').matches;
if (window.lottie) {
    const animacao = lottie.loadAnimation({
        container: document.getElementById('lottie-animation'),
        renderer: 'svg',
        loop: true,
        autoplay: !semMovimento,
        path: 'images/animacao-hero.json'
    });
    if (semMovimento) {
        animacao.addEventListener('DOMLoaded', () => animacao.goToAndStop(animacao.totalFrames / 2, true));
    }
}

// ===== Máscara do celular =====
document.getElementById('telefone').addEventListener('input', (e) => {
    const n = e.target.value.replace(/\D/g, '').slice(0, 11);
    const corte = n.length > 10 ? 7 : 6;
    let texto = n;
    if (n.length > 2) texto = `(${n.slice(0, 2)}) ${n.slice(2, corte)}`;
    if (n.length > corte) texto += `-${n.slice(corte)}`;
    e.target.value = texto;
});

// ===== Envio do formulário =====
const form = document.getElementById('form-contato');
const retorno = document.getElementById('retorno');

form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const botao = form.querySelector('button');
    botao.disabled = true;
    botao.textContent = 'Enviando...';
    retorno.textContent = '';
    retorno.classList.remove('erro');

    try {
        const resposta = await fetch(form.action, {
            method: 'POST',
            body: new FormData(form),
            headers: { Accept: 'application/json' }
        });
        if (!resposta.ok) throw new Error(resposta.status);
        form.reset();
        retorno.textContent = 'Mensagem enviada. Vou responder pelo e-mail informado.';
    } catch {
        retorno.classList.add('erro');
        retorno.textContent = 'A mensagem não foi enviada. Confira sua conexão e tente de novo, ou escreva para jonasgabrieel@gmail.com.';
    } finally {
        botao.disabled = false;
        botao.textContent = 'Enviar mensagem';
    }
});

document.getElementById('ano').textContent = new Date().getFullYear();
