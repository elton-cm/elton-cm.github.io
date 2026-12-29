const header = document.querySelector('.header');
const lightSections = document.querySelectorAll('[data-light-header]');
const marketingArea = document.querySelector('.hero__area--marketing');
const photo = document.querySelector('.hero__photo');
const HAIR_TOP = 40 / 753;

let height = header.offsetHeight;
let lightMargin = '';
let lightObserver;
const underHeader = new Set();

const observeLightSections = () => {
  const margin = `-${height + 1}px 0px -${Math.max(0, window.innerHeight - height - 2)}px 0px`;
  if (margin === lightMargin) return;
  lightMargin = margin;

  lightObserver?.disconnect();
  underHeader.clear();
  lightObserver = new IntersectionObserver((entries) => {
    entries.forEach(({ target, isIntersecting }) => {
      if (isIntersecting) underHeader.add(target);
      else underHeader.delete(target);
    });
    header.classList.toggle('header--light', underHeader.size > 0);
  }, { rootMargin: margin });
  lightSections.forEach((section) => lightObserver.observe(section));
};

const setUpHeroLogo = () => {
  const container = header.querySelector('.header__container');
  const logo = header.querySelector('.header__logo');
  const menu = header.querySelector('.menu');
  const socials = header.querySelector('.socials');
  let logoLine = Infinity;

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

  const updateLogo = () => {
    header.classList.toggle('header--with-logo', window.scrollY >= logoLine);
  };

  const findLogoLine = () => {
    const box = photo.getBoundingClientRect();
    const hairLine = box.top + box.height * HAIR_TOP;
    logoLine = window.scrollY + Math.min(marketingArea.getBoundingClientRect().bottom, hairLine) - height;
    updateLogo();
  };

  const heroObserver = new ResizeObserver(findLogoLine);
  [marketingArea, photo.parentElement].forEach((element) => heroObserver.observe(element));

  const menuObserver = new ResizeObserver(centerMenu);
  [menu, socials].forEach((element) => menuObserver.observe(element));

  window.addEventListener('scroll', updateLogo, { passive: true });
  document.fonts.ready.then(findLogoLine);

  return () => {
    centerMenu();
    findLogoLine();
  };
};

const measureHeroLogo = marketingArea && photo ? setUpHeroLogo() : () => {};

const measure = () => {
  height = header.offsetHeight;
  measureHeroLogo();
  observeLightSections();
};

measure();
new ResizeObserver(measure).observe(header);
window.addEventListener('resize', measure, { passive: true });
