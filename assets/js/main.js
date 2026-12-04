const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

const filterButtons = document.querySelectorAll('.filter');
const menuCards = document.querySelectorAll('.menu-card');

function filterMenu(filter) {
  menuCards.forEach((card) => {
    const matches = filter === 'todos' || card.dataset.category === filter;

    card.classList.remove('is-entering');

    if (matches) {
      card.hidden = false;
      void card.offsetWidth;
      card.classList.add('is-entering');
    } else {
      card.hidden = true;
    }
  });
}

filterButtons.forEach((button) => {
  button.addEventListener('click', () => {
    filterButtons.forEach((item) => {
      item.setAttribute('aria-pressed', String(item === button));
    });

    filterMenu(button.dataset.filter);
  });
});

const internalLinks = document.querySelectorAll('a[href^="#"]');

internalLinks.forEach((link) => {
  link.addEventListener('click', (event) => {
    const hash = link.getAttribute('href');

    if (!hash || hash === '#') {
      return;
    }

    const target = document.querySelector(hash);

    if (!target) {
      return;
    }

    event.preventDefault();

    target.scrollIntoView({
      behavior: prefersReducedMotion.matches ? 'auto' : 'smooth',
      block: 'start',
    });

    target.setAttribute('tabindex', '-1');
    target.focus({ preventScroll: true });
    history.pushState(null, '', hash);
  });
});
