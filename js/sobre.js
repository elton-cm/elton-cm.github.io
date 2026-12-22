/*
 * sobre.js — a cena da secção "Conheça o Elton"
 *
 * Inspirada nas páginas de produto da Apple e nos portfólios premiados no Awwwards: a secção fica
 * presa ao ecrã e a história avança à medida que se desliza a página ("scrollytelling"):
 *   1. Mercado — "Comunicar" e depois "para o Mercado" sobem letra a letra, em letras grandes;
 *   2. Pessoas — "para o Mercado" roda como um tambor para "para Pessoas";
 *   3. Olá     — a frase sai, "Olá, sou o Elton Muthombene." sobe palavra a palavra e o texto
 *                acende-se, palavra a palavra, ao ritmo do deslizar;
 *   4. Fim     — aparecem os botões "Ver CV" e "Entrar em contacto" (no telemóvel e no tablet estão
 *                sempre à vista, desde o acto 1, e o resto troca-se por cima deles).
 *
 * Este ficheiro só:
 *   - põe .sobre--cena (sem ela, a secção fica estática, com tudo à vista);
 *   - divide os textos em palavras e letras (os leitores de ecrã lêem uma cópia inteira do texto);
 *   - põe as classes dos actos já alcançados (.sobre--mercado, .sobre--pessoas, .sobre--ola,
 *     .sobre--fim, cumulativas) e as variáveis --progresso* (de 0 a 1) usadas pelo CSS.
 * Os movimentos estão todos em estilo.css (secção 5). Com menos movimento pedido no sistema, ou num
 * ecrã tão baixo que o acto 3 não caberia na cena, a secção fica estática.
 */

const seccao = document.querySelector('.sobre');

if (seccao) {
  const cabecalho = document.querySelector('.cabecalho');
  const cena = seccao.querySelector('.sobre__cena');
  const palco = seccao.querySelector('.palco--sobre');
  const comunicar = seccao.querySelector('.sobre__comunicar');
  const apresentacao = seccao.querySelector('.sobre__apresentacao');
  const botoes = seccao.querySelector('.sobre__botoes');
  const movimento = window.matchMedia('(prefers-reduced-motion: no-preference)');

  // Onde acaba cada acto, em fracção do percurso da cena (0: a cena prende-se ao ecrã; 1: solta-se)
  const FIM_MERCADO = 0.27;
  const FIM_PESSOAS = 0.54;
  // Dentro do acto 3: o texto acende-se entre estas fracções do acto; no fim, aparecem os botões
  const TEXTO_INICIO = 0.1;
  const TEXTO_FIM = 0.8;
  // O acto 1 começa quando o cimo da secção está a menos de 35% da altura da cena do cabeçalho
  // (a frase, a meio da cena, já está à vista)
  const ENTRADA = 0.35;
  const ACTOS = ['mercado', 'pessoas', 'ola', 'fim'];
  const VARIAVEIS = ['--progresso-mercado', '--progresso-pessoas', '--progresso-texto'];

  let activa = false;
  let dividida = false;
  let passo = 0;
  let pedido = 0;
  let alturaCabecalho = 0;
  let alturaCena = 0;
  let percurso = 1;

  const limitar = (valor) => Math.min(1, Math.max(0, valor));

  // Divide o texto de um elemento em <span class="palavra"> (com --i, a ordem), e cada palavra em
  // <span class="letra"> se `letras`; com `mascara`, cada palavra fica dentro de <span class="mascara">.
  // Só se divide nos espaços normais: "Elton Muthombene." (com um espaço inseparável) é uma palavra.
  // O texto dividido fica escondido dos leitores de ecrã, que lêem uma cópia inteira (invisível).
  const dividir = (elemento, { letras = false, mascara = false } = {}) => {
    const copia = document.createElement('span');
    copia.className = 'visualmente-oculto';
    copia.textContent = elemento.textContent.replace(/\s+/g, ' ').trim();

    const visivel = document.createElement('span');
    visivel.setAttribute('aria-hidden', 'true');
    visivel.append(...elemento.childNodes);
    elemento.append(copia, visivel);

    const textos = [];
    const caminho = document.createTreeWalker(visivel, NodeFilter.SHOW_TEXT);
    while (caminho.nextNode()) textos.push(caminho.currentNode);

    let indice = 0;
    for (const texto of textos) {
      const fragmento = document.createDocumentFragment();
      for (const pedaco of texto.data.split(/([^\S\u00A0]+)/)) {
        if (!pedaco) continue;
        if (/^[^\S\u00A0]+$/.test(pedaco)) {
          fragmento.append(pedaco);
          continue;
        }
        const palavra = document.createElement('span');
        palavra.className = 'palavra';
        if (letras) {
          for (const caracter of pedaco) {
            const letra = document.createElement('span');
            letra.className = 'letra';
            letra.style.setProperty('--i', indice++);
            letra.textContent = caracter;
            palavra.append(letra);
          }
        } else {
          palavra.style.setProperty('--i', indice++);
          palavra.textContent = pedaco;
        }
        if (mascara) {
          const envolucro = document.createElement('span');
          envolucro.className = 'mascara';
          envolucro.append(palavra);
          fragmento.append(envolucro);
        } else {
          fragmento.append(palavra);
        }
      }
      texto.replaceWith(fragmento);
    }
    elemento.style.setProperty('--partes', indice);
  };

  const dividirTextos = () => {
    if (dividida) return;
    dividida = true;
    // "Comunicar" só na primeira frase: na segunda está escondido (é a mesma palavra, no mesmo sítio)
    seccao.querySelectorAll('.comunicar--mercado .comunicar__verbo, .comunicar__destino')
      .forEach((linha) => dividir(linha, { letras: true }));
    dividir(seccao.querySelector('.sobre__ola'), { mascara: true });
    dividir(seccao.querySelector('.sobre__texto'));
  };

  const medir = () => {
    alturaCabecalho = cabecalho ? cabecalho.offsetHeight : 0;
    alturaCena = cena.offsetHeight;
    percurso = Math.max(1, seccao.offsetHeight - alturaCena);
  };

  // No telemóvel e no tablet, os botões estão sempre à vista: a apresentação abre-se na grelha da
  // cena (display: contents), com os botões por baixo do resto (ver estilo.css, secção 5)
  const botoesSempreAVista = () => getComputedStyle(apresentacao).display === 'contents';

  // O acto 3 (título, texto e botões) e a frase "Comunicar…" cabem na cena? Com os botões sempre à
  // vista, a grelha da cena já tem tudo: cabe se os botões não passam do fundo da cena.
  const cabe = () => {
    const estilo = getComputedStyle(palco);
    if (botoesSempreAVista()) {
      const fundo = palco.getBoundingClientRect().bottom - parseFloat(estilo.paddingBottom);
      return botoes.getBoundingClientRect().bottom <= fundo + 1;
    }
    const disponivel = palco.clientHeight - parseFloat(estilo.paddingTop) - parseFloat(estilo.paddingBottom);
    return apresentacao.offsetHeight <= disponivel && comunicar.offsetHeight <= disponivel;
  };

  const actualizar = () => {
    pedido = 0;
    if (!activa) return;

    const topo = seccao.getBoundingClientRect().top - alturaCabecalho;
    const total = limitar(-topo / percurso);
    // Dentro de cada acto, de 0 a 1 (MERCADO e PESSOAS, no fundo, andam de lado ao longo do seu)
    const mercado = limitar(total / FIM_MERCADO);
    const pessoas = limitar((total - FIM_MERCADO) / (FIM_PESSOAS - FIM_MERCADO));
    const ola = limitar((total - FIM_PESSOAS) / (1 - FIM_PESSOAS));
    const texto = limitar((ola - TEXTO_INICIO) / (TEXTO_FIM - TEXTO_INICIO));

    if (topo > alturaCena * ENTRADA) passo = 0;
    else if (total < FIM_MERCADO) passo = 1;
    else if (total < FIM_PESSOAS) passo = 2;
    else if (ola < TEXTO_FIM) passo = 3;
    else passo = 4;

    ACTOS.forEach((acto, indice) => seccao.classList.toggle(`sobre--${acto}`, passo > indice));
    [mercado, pessoas, texto].forEach((valor, indice) => {
      seccao.style.setProperty(VARIAVEIS[indice], valor.toFixed(4));
    });
  };

  const pedirActualizacao = () => {
    if (!pedido) pedido = requestAnimationFrame(actualizar);
  };

  const limpar = () => {
    ACTOS.forEach((acto) => seccao.classList.remove(`sobre--${acto}`));
    VARIAVEIS.forEach((variavel) => seccao.style.removeProperty(variavel));
    passo = 0;
  };

  // Liga ou desliga a cena. Experimenta-a e mede se cabe, sem pintar pelo meio (tudo na mesma tarefa).
  const avaliar = () => {
    let liga = movimento.matches;
    if (liga) {
      dividirTextos();
      seccao.classList.add('sobre--cena');
      liga = cabe();
    }
    seccao.classList.toggle('sobre--cena', liga);
    activa = liga;
    if (activa) {
      medir();
      actualizar();
    } else {
      limpar();
    }
  };

  // Com o teclado, os botões podem receber o foco antes do acto 4: a página salta para o fim da cena,
  // para se verem o título e o texto por cima deles (não quando os botões já estão sempre à vista)
  botoes.addEventListener('focusin', () => {
    if (!activa || passo === 4 || botoesSempreAVista()) return;
    const fimDaCena = window.scrollY + seccao.getBoundingClientRect().top - alturaCabecalho + percurso;
    window.scrollTo({ top: fimDaCena, behavior: 'instant' });
  });

  avaliar();

  window.addEventListener('scroll', pedirActualizacao, { passive: true });

  let largura = window.innerWidth;
  let alturaJanela = window.innerHeight;
  window.addEventListener('resize', () => {
    // A barra do navegador do telemóvel muda a altura da janela ao deslizar; a cena (em svh) não muda,
    // por isso só se volta a avaliar quando a largura, ou a altura em mais de 150px, muda
    const mudou = window.innerWidth !== largura || Math.abs(window.innerHeight - alturaJanela) > 150;
    if (mudou) {
      largura = window.innerWidth;
      alturaJanela = window.innerHeight;
      avaliar();
    } else if (activa && !cabe()) {
      avaliar();
    } else if (activa) {
      medir();
      pedirActualizacao();
    }
  }, { passive: true });

  movimento.addEventListener('change', avaliar);

  // Com as fontes carregadas, os textos mudam de tamanho: volta a ver se cabem
  document.fonts?.ready.then(avaliar);
}
