/*
 * cabecalho.js — transição do cabeçalho, como no site da Mozilla Foundation
 * (foundation.mozilla.org: primary_nav.js, initWordmarkVisibilityOnScroll).
 *
 * Na página inicial, enquanto o texto de Marketing do hero (por baixo de MARKETING) está à vista, o
 * cabeçalho mostra só o menu (à esquerda) e as redes. Quando passa por baixo do cabeçalho, o menu
 * desliza até ao centro e o logótipo sobe para o lugar; ao voltar ao topo, tudo regressa. Nas outras
 * páginas (as dos trabalhos), o cabeçalho tem sempre o logótipo.
 *
 * Quando uma secção marcada com data-cabecalho-claro (as de fundo cinzento-claro: o Sobre e o
 * Contacto, e "Outras experiências" nas páginas dos trabalhos) chega ao cabeçalho, o cabeçalho ganha
 * a cor desse fundo (.cabecalho--claro) e o menu fica preto; ao sair delas, volta ao verde-petróleo.
 *
 * Este ficheiro só põe ou tira .cabecalho--com-logo e .cabecalho--claro e calcula --centro-menu;
 * o movimento e as cores estão em estilo.css. O estado do topo depende da classe "js" (posta no
 * <head>, antes da primeira pintura); sem JavaScript, ou num navegador sem IntersectionObserver, o
 * cabeçalho fica sempre com logótipo e verde-petróleo.
 */

const cabecalho = document.querySelector('.cabecalho');
const titulos = document.querySelector('.hero__area--marketing');
const claras = document.querySelectorAll('[data-cabecalho-claro]');

if (cabecalho && 'IntersectionObserver' in window) {
  const palco = cabecalho.querySelector('.cabecalho__palco');
  const logo = cabecalho.querySelector('.cabecalho__logo');
  const menu = cabecalho.querySelector('.menu');
  const redes = cabecalho.querySelector('.redes');

  // Distância à margem esquerda que centra o menu no cabeçalho. O menu fica sempre pelo menos a um
  // espaço (--espaco-logo-menu) do logótipo e das redes. Nos telemóveis, onde centrado tocaria no
  // logótipo, encosta à direita: acaba na margem do conteúdo (ou junto às redes). Aí, das redes só
  // fica o LinkedIn, por cima do cabeçalho (fora da linha) e só no topo: sai quando o menu desliza,
  // por isso não conta.
  const centrarMenu = () => {
    const largura = palco.clientWidth;
    const espaco = parseFloat(getComputedStyle(palco).columnGap) || 0;
    const minimo = logo.offsetWidth + espaco;
    const redesNaLinha = redes.offsetWidth && getComputedStyle(redes).position !== 'absolute';
    const maximo = largura - menu.offsetWidth - (redesNaLinha ? redes.offsetWidth + espaco : 0);
    const centrado = (largura - menu.offsetWidth) / 2;
    const centro = Math.max(minimo, centrado < minimo ? maximo : Math.min(centrado, maximo));
    cabecalho.style.setProperty('--centro-menu', `${centro.toFixed(1)}px`);
  };

  // As margens dos observadores dependem da altura do cabeçalho (muda aos 1024px e, no computador,
  // encolhe com a largura da janela), por isso voltam a criar-se quando ela muda
  let altura = 0;
  let observador;

  const observarTitulos = () => {
    if (!titulos) return;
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

  // Secções claras: o observador vê só uma faixa de 1px abaixo do cabeçalho; uma secção está "no
  // cabeçalho" enquanto cruza essa faixa. A faixa fica a 1px do cabeçalho: o observador conta como
  // cruzamento uma secção que só lhe toca, e o Sobre, ao clicar em "Trabalho", acaba exatamente na
  // linha do cabeçalho (o cabeçalho ficava claro por cima dos Trabalhos). A faixa depende da altura
  // do cabeçalho e da do ecrã, por isso o observador volta a criar-se quando uma delas muda (e logo
  // avisa do estado de cada secção).
  let observadorClaras;
  let faixa = '';
  const noCabecalho = new Set();

  const observarClaras = () => {
    if (!claras.length) return;
    const margem = `-${altura + 1}px 0px -${Math.max(0, window.innerHeight - altura - 2)}px 0px`;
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

  const medir = () => {
    centrarMenu();
    if (cabecalho.offsetHeight !== altura) {
      altura = cabecalho.offsetHeight;
      observarTitulos();
    }
    observarClaras();
  };

  // Sem o hero (páginas dos trabalhos), o cabeçalho fica com o logótipo desde o início
  if (!titulos) cabecalho.classList.add('cabecalho--com-logo');
  medir();

  // Larguras mudam com a janela e quando as fontes acabam de carregar (o menu fica mais largo)
  new ResizeObserver(medir).observe(cabecalho);
  [menu, redes].forEach((elemento) => new ResizeObserver(centrarMenu).observe(elemento));

  // A altura do ecrã também muda (janela, ou a barra do navegador no telemóvel)
  window.addEventListener('resize', observarClaras, { passive: true });
} else {
  document.documentElement.classList.remove('js');
}
