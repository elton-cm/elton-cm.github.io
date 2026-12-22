const root = document.documentElement;
const sections = [...document.querySelectorAll('.band')];
const header = document.querySelector('.header');
const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');

const NEAR = 1.5;

let layout = null;
let place = null;

const measure = () => {
  const y = window.scrollY;
  layout = {
    width: window.innerWidth,
    height: window.innerHeight,
    header: header ? header.getBoundingClientRect().height : 0,
    max: root.scrollHeight - root.clientHeight,
    sections: sections.map((section) => {
      const box = section.getBoundingClientRect();
      return { top: box.top + y, height: box.height };
    }),
  };
};

const viewportChanged = () => !layout || layout.width !== window.innerWidth || layout.height !== window.innerHeight;

const save = () => {
  if (viewportChanged()) return;
  const y = window.scrollY;
  const { header: headerHeight, max, sections: boxes } = layout;
  if (max > 0 && y >= max - NEAR) {
    place = { end: true };
    return;
  }
  const aligned = boxes.findIndex((box) => Math.abs(box.top - y) < NEAR);
  if (aligned >= 0) {
    place = { section: aligned, aligned: true };
    return;
  }
  const line = y + headerHeight;
  const index = boxes.findIndex((box) => line >= box.top && line < box.top + box.height);
  place = index >= 0 ? { section: index, ratio: (line - boxes[index].top) / boxes[index].height } : null;
};

const restore = () => {
  const target = place;
  measure();
  if (!target || !finePointer.matches) {
    save();
    return;
  }
  const { header: headerHeight, max, sections: boxes } = layout;
  if (target.end) {
    if (window.scrollY < max - NEAR) window.scrollTo({ top: root.scrollHeight, behavior: 'instant' });
  } else {
    const box = boxes[target.section];
    let y = target.aligned ? box.top : box.top + target.ratio * box.height - headerHeight;
    y = Math.max(0, Math.min(y, max));
    if (Math.abs(y - window.scrollY) > 1) window.scrollTo({ top: y, behavior: 'instant' });
  }
  place = target;
};

if (sections.length) {
  measure();
  save();
  window.addEventListener('scroll', save, { passive: true });
  window.addEventListener('resize', restore, { passive: true });
  new ResizeObserver(() => {
    if (viewportChanged()) {
      restore();
    } else {
      measure();
      save();
    }
  }).observe(document.body);
}
