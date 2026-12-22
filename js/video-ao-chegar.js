/*
 * video-ao-chegar.js — os vídeos com data-ao-chegar começam sozinhos quando se chega a eles
 *
 * Quando metade do vídeo está à vista, começa a tocar; quando sai do ecrã, pára, e volta a tocar ao
 * regressar. Se a pessoa o pausar, ou se ele chegar ao fim, já não recomeça sozinho (recomeça se ela
 * carregar em tocar).
 *
 * Som: os navegadores só deixam um vídeo tocar sozinho com som depois de a pessoa ter interagido com
 * o site (por exemplo, ao clicar no painel da página inicial para chegar aqui). Se o som for
 * bloqueado, o vídeo começa sem som e liga-se nos controlos.
 *
 * Com menos movimento pedido no sistema, não começa sozinho.
 */

const videos = document.querySelectorAll('video[data-ao-chegar]');
const movimento = window.matchMedia('(prefers-reduced-motion: no-preference)');

if (videos.length && 'IntersectionObserver' in window) {
  const pausadosAqui = new WeakSet(); // pausados por este ficheiro, ao sair do ecrã: voltam a tocar
  const parados = new WeakSet(); // pausados pela pessoa: não recomeçam sozinhos

  const tocar = async (video) => {
    try {
      await video.play();
    } catch (erro) {
      if (erro.name !== 'NotAllowedError' || video.muted) return;
      video.muted = true; // o som foi bloqueado: começa sem som
      try {
        await video.play();
      } catch {
        // nem sem som: fica parado, com a capa e os controlos
      }
    }
  };

  const observador = new IntersectionObserver((entradas) => {
    entradas.forEach(({ target: video, isIntersecting, intersectionRatio }) => {
      if (intersectionRatio >= 0.5) {
        if (!movimento.matches || !video.paused || video.ended || parados.has(video)) return;
        pausadosAqui.delete(video);
        tocar(video);
      } else if (!isIntersecting && !video.paused) {
        pausadosAqui.add(video);
        video.pause();
      }
    });
  }, { threshold: [0, 0.5] });

  videos.forEach((video) => {
    video.addEventListener('pause', () => {
      if (!pausadosAqui.has(video) && !video.ended) parados.add(video);
    });
    video.addEventListener('play', () => parados.delete(video));
    observador.observe(video);
  });
}
