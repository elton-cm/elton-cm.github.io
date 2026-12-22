/*
 * manter-lugar.js — ao mudar o tamanho da janela (ecrã inteiro, maximizar), a página fica onde estava
 *
 * Várias secções têm a altura do ecrã: ao passar a ecrã inteiro ficam mais altas e, como o navegador
 * mantém a posição em píxeis, quem estava no Contacto passava a ver o fim dos Trabalhos (e o inverso,
 * ao voltar à janela normal). Aqui guarda-se, a cada deslizar, onde se está:
 *   - no fim da página;
 *   - com uma secção encostada ao topo do ecrã (como as deixa o menu);
 *   - ou a meio de uma secção, na proporção dela que já passou por baixo do cabeçalho;
 * e, quando o ecrã muda de tamanho, volta-se a esse sítio.
 *
 * Só com rato (computador): nos telemóveis, a barra do endereço muda a altura do ecrã enquanto se
 * desliza com o dedo, e isto lutaria com ele.
 */

const raiz = document.documentElement;
const seccoes = [...document.querySelectorAll('.banda')];
const cabecalho = document.querySelector('.cabecalho');
const comRato = window.matchMedia('(hover: hover) and (pointer: fine)');

// Até esta distância (px), conta como encostado (ao fim da página, ao topo do ecrã)
const PERTO = 1.5;

// As medidas da página para o tamanho de ecrã actual (lidas só quando a página muda, não a cada
// deslizar) e o sítio onde se está
let medidas = null;
let lugar = null;

const medir = () => {
  const y = window.scrollY;
  medidas = {
    largura: window.innerWidth,
    altura: window.innerHeight,
    cabecalho: cabecalho ? cabecalho.getBoundingClientRect().height : 0,
    maximo: raiz.scrollHeight - raiz.clientHeight,
    seccoes: seccoes.map((seccao) => {
      const caixa = seccao.getBoundingClientRect();
      return { topo: caixa.top + y, altura: caixa.height };
    }),
  };
};

const ecraMudou = () => !medidas || medidas.largura !== window.innerWidth || medidas.altura !== window.innerHeight;

const guardar = () => {
  // Medidas de outro tamanho de ecrã (o deslizar que o navegador faz ao encolher a janela chega antes
  // de se voltar a medir): o sítio guardado é o de antes
  if (ecraMudou()) return;
  const y = window.scrollY;
  const { cabecalho: alturaCabecalho, maximo, seccoes: caixas } = medidas;
  if (maximo > 0 && y >= maximo - PERTO) {
    lugar = { fim: true };
    return;
  }
  const encostada = caixas.findIndex((caixa) => Math.abs(caixa.topo - y) < PERTO);
  if (encostada >= 0) {
    lugar = { seccao: encostada, encostada: true };
    return;
  }
  const linha = y + alturaCabecalho; // o que está logo abaixo do cabeçalho
  const indice = caixas.findIndex((caixa) => linha >= caixa.topo && linha < caixa.topo + caixa.altura);
  lugar = indice >= 0 ? { seccao: indice, proporcao: (linha - caixas[indice].topo) / caixas[indice].altura } : null;
};

const repor = () => {
  const alvo = lugar;
  medir();
  if (!alvo || !comRato.matches) {
    guardar();
    return;
  }
  const { cabecalho: alturaCabecalho, maximo, seccoes: caixas } = medidas;
  if (alvo.fim) {
    // Para lá do fim: o navegador pára no fim verdadeiro (que pode ter uma fracção de píxel a mais)
    if (window.scrollY < maximo - PERTO) window.scrollTo({ top: raiz.scrollHeight, behavior: 'instant' });
  } else {
    const caixa = caixas[alvo.seccao];
    let y = alvo.encostada ? caixa.topo : caixa.topo + alvo.proporcao * caixa.altura - alturaCabecalho;
    y = Math.max(0, Math.min(y, maximo));
    if (Math.abs(y - window.scrollY) > 1) window.scrollTo({ top: y, behavior: 'instant' });
  }
  // O mesmo sítio, mesmo que o ecrã volte a mudar antes de se deslizar (a janela pode crescer aos poucos)
  lugar = alvo;
};

if (seccoes.length) {
  medir();
  guardar();
  window.addEventListener('scroll', guardar, { passive: true });
  // Este ficheiro é o último a ser carregado: quando chega aqui, os outros (a cena do Sobre) já se
  // ajustaram ao ecrã novo
  window.addEventListener('resize', repor, { passive: true });
  // A página muda de altura (fontes, imagens, a cena do Sobre): só se voltam a ler as medidas. Se o
  // ecrã também mudou, é um redimensionar que ainda não chegou
  new ResizeObserver(() => {
    if (ecraMudou()) {
      repor();
    } else {
      medir();
      guardar();
    }
  }).observe(document.body);
}
