const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav-links');
menuButton?.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
});
nav?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuButton?.setAttribute('aria-expanded', 'false');
}));
document.querySelector('#year').textContent = new Date().getFullYear();
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));


// Branded opening: auto-dismiss after the short reveal, or let visitors skip it.
(() => {
  const intro = document.getElementById('introScreen');
  const skip = document.getElementById('introSkip');
  if (!intro) return;

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let dismissed = false;

  const dismissIntro = () => {
    if (dismissed) return;
    dismissed = true;
    intro.classList.add('is-leaving');
    window.setTimeout(() => {
      intro.classList.add('is-hidden');
      intro.setAttribute('aria-hidden', 'true');
    }, reducedMotion ? 180 : 800);
  };

  skip?.addEventListener('click', dismissIntro);
  window.setTimeout(dismissIntro, reducedMotion ? 500 : 3950);
})();
