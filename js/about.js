const section = document.querySelector('.about');
const header = document.querySelector('.header');
const scene = section.querySelector('.about__scene');
const container = section.querySelector('.container--about');
const communicate = section.querySelector('.about__communicate');
const intro = section.querySelector('.about__intro');
const buttons = section.querySelector('.about__buttons');
const motion = window.matchMedia('(prefers-reduced-motion: no-preference)');

const ACTS = ['market', 'people', 'hello', 'end'];
const PROGRESS = ['--progress-market', '--progress-people', '--progress-text'];
const LAST_STEP = ACTS.length;

const MARKET_END = 0.27;
const PEOPLE_END = 0.54;
const TEXT_START = 0.1;
const TEXT_END = 0.8;
const ENTRY = 0.35;

const AUTOPLAY_MARKET = 2500;
const AUTOPLAY_PEOPLE = 2500;
const AUTOPLAY_TEXT_DELAY = 900;
const AUTOPLAY_TEXT = 3000;
const AUTOPLAY_HELLO_START = AUTOPLAY_MARKET + AUTOPLAY_PEOPLE;
const AUTOPLAY_TEXT_START = AUTOPLAY_HELLO_START + AUTOPLAY_TEXT_DELAY;
const AUTOPLAY_END = AUTOPLAY_TEXT_START + AUTOPLAY_TEXT;
const PLAYED_KEY = 'about-autoplay-played';

const wasPlayed = () => {
  try {
    return sessionStorage.getItem(PLAYED_KEY) === 'true';
  } catch {
    return false;
  }
};

const rememberPlayed = () => {
  try {
    sessionStorage.setItem(PLAYED_KEY, 'true');
  } catch {}
};

let mode = wasPlayed() ? 'scroll' : 'autoplay';
let active = false;
let split = false;
let step = 0;
let progress = [];
let frame = 0;
let autoplayStart = null;
let autoplayFrame = 0;
let headerHeight = 0;
let sceneHeight = 0;
let distance = 1;

const clamp = (value) => Math.min(1, Math.max(0, value));

const createSpan = (className, text) => {
  const span = document.createElement('span');
  span.className = className;
  if (text !== undefined) span.textContent = text;
  return span;
};

const splitText = (element, { letters = false, mask = false } = {}) => {
  const copy = createSpan('visually-hidden', element.textContent.replace(/\s+/g, ' ').trim());
  const visible = document.createElement('span');
  visible.setAttribute('aria-hidden', 'true');
  visible.append(...element.childNodes);
  element.append(copy, visible);

  const textNodes = [];
  const walker = document.createTreeWalker(visible, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) textNodes.push(walker.currentNode);

  let index = 0;
  textNodes.forEach((textNode) => {
    const fragment = document.createDocumentFragment();
    textNode.data.split(/([^\S\u00A0]+)/).forEach((piece) => {
      if (!piece) return;
      if (/^[^\S\u00A0]+$/.test(piece)) {
        fragment.append(piece);
        return;
      }

      const word = createSpan('word');
      if (letters) {
        [...piece].forEach((character) => {
          const letter = createSpan('letter', character);
          letter.style.setProperty('--i', index++);
          word.append(letter);
        });
      } else {
        word.style.setProperty('--i', index++);
        word.textContent = piece;
      }

      if (mask) {
        const wrapper = createSpan('mask');
        wrapper.append(word);
        fragment.append(wrapper);
      } else {
        fragment.append(word);
      }
    });
    textNode.replaceWith(fragment);
  });
  element.style.setProperty('--parts', index);
};

const splitTexts = () => {
  if (split) return;
  split = true;
  section.querySelectorAll('.communicate--market .communicate__verb, .communicate__target')
    .forEach((line) => splitText(line, { letters: true }));
  splitText(section.querySelector('.about__hello'), { mask: true });
  splitText(section.querySelector('.about__text'));
};

const measure = () => {
  headerHeight = header.offsetHeight;
  sceneHeight = scene.offsetHeight;
  distance = Math.max(1, section.offsetHeight - sceneHeight);
};

const buttonsAlwaysVisible = () => getComputedStyle(intro).display === 'contents';

const fits = () => {
  const style = getComputedStyle(container);
  if (buttonsAlwaysVisible()) {
    const bottom = container.getBoundingClientRect().bottom - parseFloat(style.paddingBottom);
    return buttons.getBoundingClientRect().bottom <= bottom + 1;
  }
  const available = container.clientHeight - parseFloat(style.paddingTop) - parseFloat(style.paddingBottom);
  return intro.offsetHeight <= available && communicate.offsetHeight <= available;
};

const visibleShare = () => {
  const box = scene.getBoundingClientRect();
  return (Math.min(box.bottom, window.innerHeight) - Math.max(box.top, headerHeight)) / sceneHeight;
};

const keepInPlace = (change) => {
  const anchor = section.getBoundingClientRect().bottom <= headerHeight
    ? () => section.getBoundingClientRect().bottom
    : () => scene.getBoundingClientRect().top;
  document.body.style.overflowAnchor = 'none';
  const before = anchor();
  change();
  const shift = anchor() - before;
  if (shift) window.scrollTo({ top: window.scrollY + shift, behavior: 'instant' });
  requestAnimationFrame(() => document.body.style.removeProperty('overflow-anchor'));
  measure();
};

const apply = (nextStep, ...values) => {
  if (nextStep !== step) {
    step = nextStep;
    ACTS.forEach((act, index) => section.classList.toggle(`about--${act}`, step > index));
  }
  values.forEach((value, index) => {
    const text = value.toFixed(4);
    if (progress[index] === text) return;
    progress[index] = text;
    section.style.setProperty(PROGRESS[index], text);
  });
};

const reset = () => {
  ACTS.forEach((act) => section.classList.remove(`about--${act}`));
  PROGRESS.forEach((property) => section.style.removeProperty(property));
  step = 0;
  progress = [];
};

const followScroll = () => {
  const top = section.getBoundingClientRect().top - headerHeight;
  const total = clamp(-top / distance);
  const hello = clamp((total - PEOPLE_END) / (1 - PEOPLE_END));

  let next = LAST_STEP;
  if (top > sceneHeight * ENTRY) next = 0;
  else if (total < MARKET_END) next = 1;
  else if (total < PEOPLE_END) next = 2;
  else if (hello < TEXT_END) next = 3;

  apply(
    next,
    clamp(total / MARKET_END),
    clamp((total - MARKET_END) / (PEOPLE_END - MARKET_END)),
    clamp((hello - TEXT_START) / (TEXT_END - TEXT_START)),
  );
};

const stopAutoplay = () => {
  cancelAnimationFrame(autoplayFrame);
  autoplayFrame = 0;
  autoplayStart = null;
};

const finishAutoplay = () => {
  stopAutoplay();
  apply(LAST_STEP, 1, 1, 1);
  mode = 'played';
  rememberPlayed();
  keepInPlace(() => section.classList.add('about--compact'));
};

const playFrame = (now) => {
  const elapsed = Math.max(0, now - autoplayStart);
  if (elapsed >= AUTOPLAY_END) {
    finishAutoplay();
    return;
  }

  let next = 3;
  if (elapsed < AUTOPLAY_MARKET) next = 1;
  else if (elapsed < AUTOPLAY_HELLO_START) next = 2;

  apply(
    next,
    clamp(elapsed / AUTOPLAY_MARKET),
    clamp((elapsed - AUTOPLAY_MARKET) / AUTOPLAY_PEOPLE),
    clamp((elapsed - AUTOPLAY_TEXT_START) / AUTOPLAY_TEXT),
  );
  autoplayFrame = requestAnimationFrame(playFrame);
};

const startAutoplay = () => {
  autoplayStart = performance.now();
  autoplayFrame = requestAnimationFrame(playFrame);
};

const update = () => {
  frame = 0;
  if (!active) return;

  if (mode === 'scroll') {
    followScroll();
    return;
  }

  const visible = visibleShare();
  if (mode === 'played') {
    if (visible > 0) return;
    mode = 'scroll';
    keepInPlace(() => section.classList.remove('about--compact'));
    followScroll();
  } else if (autoplayStart === null) {
    if (visible >= 1 - ENTRY) startAutoplay();
  } else if (visible <= 0) {
    stopAutoplay();
    apply(0, 0, 0, 0);
  }
};

const requestUpdate = () => {
  if (!frame) frame = requestAnimationFrame(update);
};

const evaluate = () => {
  let enable = motion.matches;
  if (enable) {
    splitTexts();
    section.classList.add('about--scene');
    enable = fits();
  }
  section.classList.toggle('about--scene', enable);
  active = enable;

  if (active) {
    measure();
    update();
    return;
  }

  stopAutoplay();
  section.classList.remove('about--compact');
  if (mode === 'played') mode = 'scroll';
  reset();
};

buttons.addEventListener('focusin', () => {
  if (!active || step === LAST_STEP || buttonsAlwaysVisible()) return;
  if (mode === 'autoplay') {
    finishAutoplay();
    return;
  }
  const sceneEnd = window.scrollY + section.getBoundingClientRect().top - headerHeight + distance;
  window.scrollTo({ top: sceneEnd, behavior: 'instant' });
});

let viewportWidth = window.innerWidth;
let viewportHeight = window.innerHeight;

window.addEventListener('resize', () => {
  const changed = window.innerWidth !== viewportWidth || Math.abs(window.innerHeight - viewportHeight) > 150;
  if (changed) {
    viewportWidth = window.innerWidth;
    viewportHeight = window.innerHeight;
    evaluate();
  } else if (active && !fits()) {
    evaluate();
  } else if (active) {
    measure();
    requestUpdate();
  }
}, { passive: true });

window.addEventListener('scroll', requestUpdate, { passive: true });
motion.addEventListener('change', evaluate);
document.fonts.ready.then(evaluate);
evaluate();
