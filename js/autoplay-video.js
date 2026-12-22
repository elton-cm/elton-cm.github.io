const videos = document.querySelectorAll('video[data-autoplay]');
const motion = window.matchMedia('(prefers-reduced-motion: no-preference)');

if (videos.length && 'IntersectionObserver' in window) {
  const pausedByScript = new WeakSet();
  const pausedByUser = new WeakSet();

  const play = async (video) => {
    try {
      await video.play();
    } catch (error) {
      if (error.name !== 'NotAllowedError' || video.muted) return;
      video.muted = true;
      try {
        await video.play();
      } catch {}
    }
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(({ target: video, isIntersecting, intersectionRatio }) => {
      if (intersectionRatio >= 0.5) {
        if (!motion.matches || !video.paused || video.ended || pausedByUser.has(video)) return;
        pausedByScript.delete(video);
        play(video);
      } else if (!isIntersecting && !video.paused) {
        pausedByScript.add(video);
        video.pause();
      }
    });
  }, { threshold: [0, 0.5] });

  videos.forEach((video) => {
    video.addEventListener('pause', () => {
      if (!pausedByScript.has(video) && !video.ended) pausedByUser.add(video);
    });
    video.addEventListener('play', () => pausedByUser.delete(video));
    observer.observe(video);
  });
}
