const menu = document.querySelector('#menu');
const toggle = document.querySelector('.responsive-menu-toggle');
const products = menu.querySelector('.menu-item-has-children > a');
function setExpanded(link, panel, open) {
  panel.classList.toggle('open', open);
  link.setAttribute('aria-expanded', String(open));
}
for (const [link, panel] of [[toggle, menu], [products, products.parentElement]]) {
  link.addEventListener('click', event => {
    event.preventDefault();
    setExpanded(link, panel, !panel.classList.contains('open'));
  });
}
document.addEventListener('click', event => {
  if (!event.target.closest('.menu_wrapper')) {
    setExpanded(products, products.parentElement, false);
    setExpanded(toggle, menu, false);
  }
});
document.addEventListener('keydown', event => {
  if (event.key !== 'Escape') return;
  if (products.parentElement.classList.contains('open')) {
    setExpanded(products, products.parentElement, false);
    products.focus();
  } else if (menu.classList.contains('open')) {
    setExpanded(toggle, menu, false);
    toggle.focus();
  }
});
const hero = document.querySelector('.hero-slider');
if (hero) {
  const slides = [...hero.querySelectorAll('img')];
  let current = 0;
  function advance(step) {
    slides[current].hidden = true;
    current = (current + step + slides.length) % slides.length;
    slides[current].hidden = false;
  }
  hero.querySelector('.prev').onclick = () => advance(-1);
  hero.querySelector('.next').onclick = () => advance(1);
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
    setInterval(() => {
      if (!document.hidden && !hero.matches(':hover, :focus-within')) advance(1);
    }, 6500);
  }
}
for (const rail of document.querySelectorAll('.lgx-logo-carousel')) {
  const controls = document.createElement('div');
  controls.className = 'carousel-controls';
  rail.after(controls);
  function scroll(step) {
    const end = rail.scrollWidth - rail.clientWidth;
    const left = step > 0 && rail.scrollLeft >= end - 2 ? 0
      : step < 0 && rail.scrollLeft <= 1 ? end
      : rail.scrollLeft + step * (rail.firstElementChild.offsetWidth + 10);
    rail.scrollTo({left, behavior: 'instant'});
  }
  for (const [step, label] of [[-1, 'Previous machines'], [1, 'Next machines']]) {
    const button = document.createElement('button');
    button.textContent = step < 0 ? '‹' : '›';
    button.setAttribute('aria-label', label);
    button.onclick = () => scroll(step);
    controls.append(button);
  }
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
    setInterval(() => {
      if (!document.hidden && !rail.parentElement.matches(':hover, :focus-within')) scroll(1);
    }, 3200);
  }
}
