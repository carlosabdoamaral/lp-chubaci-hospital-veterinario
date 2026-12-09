// Revela elementos uma vez, quando entram na tela.
export function initReveal() {
  const targets = document.querySelectorAll('[data-reveal], [data-split], [data-arch], [data-seal], [data-draw]');

  document.querySelectorAll('[data-reveal-group]').forEach((group) => {
    group.querySelectorAll('[data-reveal]').forEach((el, i) => {
      el.style.setProperty('--delay', `${i * 90}ms`);
    });
  });

  if (!('IntersectionObserver' in window)) {
    targets.forEach((el) => el.classList.add('is-in'));
    return;
  }

  let watched;
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      (watched.get(entry.target) || [entry.target]).forEach((el) => el.classList.add('is-in'));
      io.unobserve(entry.target);
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });

  // Elementos com clip-path total não geram interseção: observa o pai e revela o filho.
  watched = new Map();
  targets.forEach((el) => {
    const probe = el.matches('[data-arch], [data-seal]') ? el.parentElement : el;
    if (!watched.has(probe)) watched.set(probe, []);
    watched.get(probe).push(el);
    io.observe(probe);
  });
}
