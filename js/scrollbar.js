const root = document.documentElement;
const footer = document.querySelector('.footer');
const followsScroll = CSS.supports('animation-timeline', 'scroll()');

const clips = [...document.querySelectorAll('.band')].map((band) => {
  const clip = document.createElement('div');
  clip.className = 'scrollbar';
  clip.setAttribute('aria-hidden', 'true');
  clip.innerHTML = '<div class="scrollbar__track"><div class="scrollbar__slider"><div class="scrollbar__thumb"></div></div></div>';
  band.append(clip);
  return clip;
});

const values = new Map();
const setProperty = (name, value) => {
  if (values.get(name) === value) return;
  values.set(name, value);
  clips.forEach((clip) => clip.style.setProperty(name, value));
};

const maxScroll = () => root.scrollHeight - root.clientHeight;

const position = () => {
  const max = maxScroll();
  setProperty('--scrollbar-progress', max > 0 ? Math.min(window.scrollY / max, 1).toFixed(4) : '0');
};

const measure = () => {
  const { scrollHeight, clientHeight } = root;
  const box = footer.getBoundingClientRect();
  const top = box.top + window.scrollY;
  const bottom = box.bottom + window.scrollY;
  const end = scrollHeight - bottom > 1 ? scrollHeight : bottom;
  const scale = window.devicePixelRatio || 1;
  setProperty('--footer-height-at-end', `${(Math.round(end * scale) / scale - top).toFixed(3)}px`);
  setProperty('--scrollbar-ratio', (clientHeight / scrollHeight).toFixed(4));
  root.classList.toggle('no-scroll', scrollHeight <= clientHeight);
  if (!followsScroll) position();
};

let drag = null;

clips.forEach((clip) => {
  const thumb = clip.querySelector('.scrollbar__thumb');

  thumb.addEventListener('pointerdown', (event) => {
    if (event.button !== 0) return;
    event.preventDefault();
    thumb.setPointerCapture(event.pointerId);
    const travel = thumb.parentElement.getBoundingClientRect().height;
    drag = { y: event.clientY, top: window.scrollY, scale: travel > 0 ? maxScroll() / travel : 0 };
    root.classList.add('scrollbar-dragging');
  });

  thumb.addEventListener('pointermove', (event) => {
    if (!drag) return;
    window.scrollTo({ top: drag.top + (event.clientY - drag.y) * drag.scale, behavior: 'instant' });
  });

  thumb.addEventListener('lostpointercapture', () => {
    drag = null;
    root.classList.remove('scrollbar-dragging');
  });

  thumb.addEventListener('pointerenter', () => root.classList.add('scrollbar-hover'));
  thumb.addEventListener('pointerleave', () => root.classList.remove('scrollbar-hover'));
});

measure();
new ResizeObserver(measure).observe(document.body);
window.addEventListener('resize', measure, { passive: true });
window.addEventListener('scrollend', measure, { passive: true });
if (!followsScroll) window.addEventListener('scroll', position, { passive: true });
