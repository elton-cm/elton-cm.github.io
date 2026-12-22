const root = document.documentElement;
const bands = [...document.querySelectorAll('.band')];

const luminance = (color) => {
  const [r, g, b] = color.match(/[\d.]+/g).slice(0, 3).map((value) => {
    const c = value / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};

const DARK_THRESHOLD = 0.28;

const isTransparent = (color) => /^rgba\(.*,\s*0\)$/.test(color) || color === 'transparent';
const backgroundOf = (element) => {
  const color = getComputedStyle(element).backgroundColor;
  return isTransparent(color) ? getComputedStyle(document.body).backgroundColor : color;
};

const thumbs = bands.map((band) => {
  const clip = document.createElement('div');
  clip.className = 'scrollbar';
  clip.setAttribute('aria-hidden', 'true');
  clip.classList.toggle('scrollbar--light', luminance(backgroundOf(band)) < DARK_THRESHOLD);
  clip.innerHTML = '<div class="scrollbar__track"><div class="scrollbar__slider">'
    + '<div class="scrollbar__thumb"></div></div></div>';
  band.append(clip);
  return clip.querySelector('.scrollbar__thumb');
});

const footer = document.querySelector('.footer');

const values = new Map();
const setProperty = (name, value) => {
  if (values.get(name) === value) return;
  values.set(name, value);
  root.style.setProperty(name, value);
};

const noScrollTimeline = !CSS.supports('animation-timeline', 'scroll()');
const maxScroll = () => root.scrollHeight - root.clientHeight;
const position = () => {
  const max = maxScroll();
  setProperty('--scrollbar-progress', max > 0 ? Math.min(window.scrollY / max, 1).toFixed(4) : '0');
};

const measure = () => {
  const { scrollHeight, clientHeight } = root;
  if (footer) {
    const box = footer.getBoundingClientRect();
    const top = box.top + window.scrollY;
    const bottom = box.bottom + window.scrollY;
    const end = scrollHeight - bottom > 1 ? scrollHeight : bottom;
    const scale = window.devicePixelRatio || 1;
    setProperty('--footer-height-at-end', `${(Math.round(end * scale) / scale - top).toFixed(3)}px`);
  }
  setProperty('--scrollbar-ratio', (clientHeight / scrollHeight).toFixed(4));
  root.classList.toggle('no-scroll', scrollHeight - clientHeight <= 0);
  if (noScrollTimeline) position();
};

let drag = null;
const release = () => {
  drag = null;
  root.classList.remove('scrollbar-dragging');
};

thumbs.forEach((thumb) => {
  thumb.addEventListener('pointerdown', (e) => {
    if (e.button !== 0) return;
    e.preventDefault();
    thumb.setPointerCapture(e.pointerId);
    const travel = thumb.parentElement.getBoundingClientRect().height;
    drag = { y: e.clientY, top: window.scrollY, scale: travel > 0 ? maxScroll() / travel : 0 };
    root.classList.add('scrollbar-dragging');
  });
  thumb.addEventListener('pointermove', (e) => {
    if (!drag) return;
    window.scrollTo({ top: drag.top + (e.clientY - drag.y) * drag.scale, behavior: 'instant' });
  });
  thumb.addEventListener('lostpointercapture', release);
  thumb.addEventListener('pointerenter', () => root.classList.add('scrollbar-hover'));
  thumb.addEventListener('pointerleave', () => root.classList.remove('scrollbar-hover'));
});

if (thumbs.length) {
  measure();
  new ResizeObserver(measure).observe(document.body);
  window.addEventListener('resize', measure, { passive: true });
  window.addEventListener('scrollend', measure, { passive: true });
  if (noScrollTimeline) window.addEventListener('scroll', position, { passive: true });
}
