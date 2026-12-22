const header = document.querySelector('.header');
const marketingArea = document.querySelector('.hero__area--marketing');
const photo = document.querySelector('.hero__photo');
const lightSections = document.querySelectorAll('[data-light-header]');
const HAIR_TOP = 40 / 753;

if (header && 'IntersectionObserver' in window) {
  const container = header.querySelector('.header__container');
  const logo = header.querySelector('.header__logo');
  const menu = header.querySelector('.menu');
  const socials = header.querySelector('.socials');

  const centerMenu = () => {
    const width = container.clientWidth;
    const gap = parseFloat(getComputedStyle(container).columnGap) || 0;
    const min = logo.offsetWidth + gap;
    const socialsInline = socials.offsetWidth && getComputedStyle(socials).position !== 'absolute';
    const max = width - menu.offsetWidth - (socialsInline ? socials.offsetWidth + gap : 0);
    const centered = (width - menu.offsetWidth) / 2;
    const center = Math.max(min, centered < min ? max : Math.min(centered, max));
    header.style.setProperty('--menu-center', `${center.toFixed(1)}px`);
  };

  let height = 0;
  let logoFrame = 0;

  const hairLine = () => {
    if (!photo) return Infinity;
    const box = photo.getBoundingClientRect();
    return box.top + box.height * HAIR_TOP;
  };

  const updateLogo = () => {
    logoFrame = 0;
    const marketingEnd = marketingArea.getBoundingClientRect().bottom;
    header.classList.toggle('header--with-logo', Math.min(marketingEnd, hairLine()) <= height);
  };

  const requestLogoUpdate = () => {
    if (!logoFrame) logoFrame = requestAnimationFrame(updateLogo);
  };

  let lightObserver;
  let band = '';
  const underHeader = new Set();

  const observeLightSections = () => {
    if (!lightSections.length) return;
    const margin = `-${height + 1}px 0px -${Math.max(0, window.innerHeight - height - 2)}px 0px`;
    if (margin === band) return;
    band = margin;

    lightObserver?.disconnect();
    underHeader.clear();
    lightObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) underHeader.add(entry.target);
          else underHeader.delete(entry.target);
        });
        header.classList.toggle('header--light', underHeader.size > 0);
      },
      { rootMargin: margin },
    );
    lightSections.forEach((section) => lightObserver.observe(section));
  };

  const measure = () => {
    centerMenu();
    height = header.offsetHeight;
    if (marketingArea) updateLogo();
    observeLightSections();
  };

  if (marketingArea) {
    window.addEventListener('scroll', requestLogoUpdate, { passive: true });
    window.addEventListener('resize', requestLogoUpdate, { passive: true });
    document.fonts?.ready.then(requestLogoUpdate);
  } else {
    header.classList.add('header--with-logo');
  }
  measure();

  new ResizeObserver(measure).observe(header);
  [menu, socials].forEach((element) => new ResizeObserver(centerMenu).observe(element));

  window.addEventListener('resize', observeLightSections, { passive: true });
} else {
  document.documentElement.classList.remove('js');
}
