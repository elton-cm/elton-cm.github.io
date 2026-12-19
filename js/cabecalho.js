/*
 * cabecalho.js — transição do cabeçalho, como no site da Mozilla Foundation
 * (foundation.mozilla.org: primary_nav.js, initWordmarkVisibilityOnScroll).
 *
 * Enquanto os títulos do hero (MARKETING e o texto por baixo) estão à vista, o cabeçalho mostra
 * só o menu (à esquerda) e as redes. Quando passam por baixo do cabeçalho, o menu desliza até ao
 * centro e o logótipo sobe para o lugar; ao voltar ao topo, tudo regressa.
 *
 * Quando a secção Sobre ou a Contacto (as duas com o mesmo fundo claro) chega ao cabeçalho, o
 * cabeçalho ganha a cor desse fundo (.cabecalho--claro) e o menu fica preto; ao sair delas, volta ao
 * verde-petróleo.
 *
 * Este ficheiro só põe ou tira .cabecalho--com-logo e .cabecalho--claro e calcula --centro-menu;
 * o movimento e as cores estão em estilo.css. O estado do topo depende da classe "js" (posta no
 * <head>, antes da primeira pintura); sem JavaScript, ou num navegador sem IntersectionObserver, o
 * cabeçalho fica sempre com logótipo e verde-petróleo.
 */

const cabecalho = document.querySelector('.cabecalho');
const titulos = document.querySelector('.hero__area--marketing');
const claras = document.querySelectorAll('#sobre, #contacto');

if (cabecalho && titulos && 'IntersectionObserver' in window) {
  const palco = cabecalho.querySelector('.cabecalho__palco');
  const logo = cabecalho.querySelector('.cabecalho__logo');
  const menu = cabecalho.querySelector('.menu');
  const redes = cabecalho.querySelector('.redes');

  // Distância à margem esquerda que centra o menu no cabeçalho. O menu fica sempre pelo menos a um
  // espaço (--espaco-logo-menu) do logótipo e das redes. Nos telemóveis, onde centrado tocaria no
  // logótipo, encosta à direita: acaba na margem do conteúdo (ou junto às redes).
  const centrarMenu = () => {
    const largura = palco.clientWidth;
    const espaco = parseFloat(getComputedStyle(palco).columnGap) || 0;
    const minimo = logo.offsetWidth + espaco;
    const maximo = largura - menu.offsetWidth - (redes.offsetWidth ? redes.offsetWidth + espaco : 0);
    const centrado = (largura - menu.offsetWidth) / 2;
    const centro = Math.max(minimo, centrado < minimo ? maximo : Math.min(centrado, maximo));
    cabecalho.style.setProperty('--centro-menu', `${centro.toFixed(1)}px`);
  };

  let observador;
  let altura = 0;

  // A margem do observador é fixa, por isso volta a criar-se quando a altura do cabeçalho muda
  // (muda aos 1024px e, no computador, encolhe com a largura da janela).
  const observarTitulos = () => {
    if (cabecalho.offsetHeight === altura) return;
    altura = cabecalho.offsetHeight;

    observador?.disconnect();
    observador = new IntersectionObserver(
      ([entrada]) => {
        // Já passou: não está à vista na área abaixo do cabeçalho e ficou para cima, não para baixo
        const passou = !entrada.isIntersecting && entrada.boundingClientRect.top < altura;
        cabecalho.classList.toggle('cabecalho--com-logo', passou);
      },
      { rootMargin: `-${altura}px 0px 0px 0px` },
    );
    observador.observe(titulos);
  };

  // Sobre e Contacto: o observador vê só uma faixa de 1px logo abaixo do cabeçalho; uma secção está
  // "no cabeçalho" enquanto cruza essa faixa. A faixa depende da altura do cabeçalho e da do ecrã, por
  // isso o observador volta a criar-se quando uma delas muda (e logo avisa do estado de cada secção).
  let observadorClaras;
  let faixa = '';
  const noCabecalho = new Set();

  const observarClaras = () => {
    if (!claras.length) return;
    const margem = `-${altura}px 0px -${Math.max(0, window.innerHeight - altura - 1)}px 0px`;
    if (margem === faixa) return;
    faixa = margem;

    observadorClaras?.disconnect();
    noCabecalho.clear();
    observadorClaras = new IntersectionObserver(
      (entradas) => {
        entradas.forEach((entrada) => {
          if (entrada.isIntersecting) noCabecalho.add(entrada.target);
          else noCabecalho.delete(entrada.target);
        });
        cabecalho.classList.toggle('cabecalho--claro', noCabecalho.size > 0);
      },
      { rootMargin: margem },
    );
    claras.forEach((seccao) => observadorClaras.observe(seccao));
  };

  centrarMenu();
  observarTitulos();
  observarClaras();

  // Larguras mudam com a janela e quando as fontes acabam de carregar (o menu fica mais largo)
  const aoMudarTamanho = new ResizeObserver(() => {
    centrarMenu();
    observarTitulos();
    observarClaras();
  });
  [cabecalho, menu, redes].forEach((elemento) => aoMudarTamanho.observe(elemento));

  // A altura do ecrã também muda (janela, ou a barra do navegador no telemóvel)
  window.addEventListener('resize', observarClaras, { passive: true });
} else {
  document.documentElement.classList.remove('js');
}
