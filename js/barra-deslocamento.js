/*
 * barra-deslocamento.js — a barra de deslocamento do site: só a bolinha, por cima da própria página
 *
 * A barra do navegador tem sempre um trilho ao lado da página. Esta não tem: no lugar dele continua o
 * site. A bolinha anda entre o cabeçalho e o rodapé, nunca por cima deles, e tem a cor que melhor
 * se vê em cada secção (verde nos fundos claros, clara nos escuros); quando está entre duas secções,
 * tem as duas cores, divididas na fronteira.
 *
 * Como (a forma e as cores estão em estilo.css e tokens.css): cada secção (.banda) recebe uma cópia
 * da bolinha, fixa no ecrã mas recortada pela secção. O recorte e o movimento são feitos pelo próprio
 * navegador ao deslizar, sem esperar por este ficheiro, por isso a cor nunca se adianta nem se
 * atrasa. Este ficheiro só cria as cópias, dá-lhes o comprimento e trata do arrasto com o rato.
 */

const raiz = document.documentElement;
const bandas = [...document.querySelectorAll('.banda')];

// Luminância relativa (a das regras de contraste WCAG) de uma cor "rgb(r, g, b)"
const luminancia = (cor) => {
  const [r, g, b] = cor.match(/[\d.]+/g).slice(0, 3).map((valor) => {
    const c = valor / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};

// Abaixo desta luminância, a bolinha clara contrasta mais com o fundo do que a verde: é o ponto em
// que as duas (o verde-petróleo, 0,055, e o branco do hero, 0,97) têm o mesmo contraste
const LIMITE_ESCURO = 0.28;

const transparente = (cor) => /^rgba\(.*,\s*0\)$/.test(cor) || cor === 'transparent';
const fundoDe = (elemento) => {
  const cor = getComputedStyle(elemento).backgroundColor;
  return transparente(cor) ? getComputedStyle(document.body).backgroundColor : cor;
};

// Uma cópia por secção, com a cor que se vê melhor no fundo dela
const barras = bandas.map((banda) => {
  const recorte = document.createElement('div');
  recorte.className = 'barra-deslocamento';
  recorte.setAttribute('aria-hidden', 'true');
  recorte.classList.toggle('barra-deslocamento--clara', luminancia(fundoDe(banda)) < LIMITE_ESCURO);
  recorte.innerHTML = '<div class="barra-deslocamento__percurso"><div class="barra-deslocamento__barra"></div></div>';
  banda.append(recorte);
  return recorte.querySelector('.barra-deslocamento__barra');
});

// Comprimento: a parte da página à vista. Sem nada para deslizar, a bolinha não aparece
const maximo = () => raiz.scrollHeight - raiz.clientHeight;
const medir = () => {
  raiz.style.setProperty('--proporcao-barra-deslocamento', (raiz.clientHeight / raiz.scrollHeight).toFixed(4));
  raiz.classList.toggle('sem-deslocamento', maximo() <= 0);
};

// Navegadores sem animações ligadas ao deslizar (Firefox): a posição vem daqui, a cada deslizar
const semAnimacao = !CSS.supports('animation-timeline', 'scroll()');
const posicionar = () => {
  const m = maximo();
  raiz.style.setProperty('--progresso-barra-deslocamento', m > 0 ? (window.scrollY / m).toFixed(4) : '0');
};

// Arrastar a bolinha desloca a página na mesma proporção, como na barra do navegador
let arrasto = null;
const largar = () => {
  arrasto = null;
  raiz.classList.remove('barra-deslocamento-ativa');
};

barras.forEach((barra) => {
  barra.addEventListener('pointerdown', (e) => {
    if (e.button !== 0) return;
    e.preventDefault();
    barra.setPointerCapture(e.pointerId);
    const percurso = barra.parentElement.clientHeight - barra.offsetHeight;
    arrasto = { y: e.clientY, topo: window.scrollY, escala: percurso > 0 ? maximo() / percurso : 0 };
    raiz.classList.add('barra-deslocamento-ativa');
  });
  barra.addEventListener('pointermove', (e) => {
    if (!arrasto) return;
    window.scrollTo({ top: arrasto.topo + (e.clientY - arrasto.y) * arrasto.escala, behavior: 'instant' });
  });
  barra.addEventListener('lostpointercapture', largar);
  // O rato por cima de uma cópia escurece todas (a bolinha pode estar dividida entre duas secções)
  barra.addEventListener('pointerenter', () => raiz.classList.add('barra-deslocamento-rato'));
  barra.addEventListener('pointerleave', () => raiz.classList.remove('barra-deslocamento-rato'));
});

if (barras.length) {
  medir();
  // A altura da página muda (fontes, imagens, a cena do Sobre) e a do ecrã também
  new ResizeObserver(medir).observe(document.body);
  window.addEventListener('resize', medir, { passive: true });
  if (semAnimacao) {
    posicionar();
    window.addEventListener('scroll', posicionar, { passive: true });
    window.addEventListener('resize', posicionar, { passive: true });
  }
}
