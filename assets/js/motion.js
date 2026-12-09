// Efeitos ligados à rolagem: cabeçalho com fundo e selo que gira com a página.
// Nada se move sozinho em loop; com movimento reduzido, só o cabeçalho reage.
export function initMotion() {
  const header = document.querySelector('[data-header]');
  const seal = document.querySelector('.seal__ring');
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let ticking = false;

  function update() {
    const y = window.scrollY;
    header?.classList.toggle('is-scrolled', y > 24);
    if (seal && !reduce) seal.style.setProperty('--seal-rot', `${y * 0.25}deg`);
    ticking = false;
  }

  window.addEventListener('scroll', () => {
    if (!ticking) { requestAnimationFrame(update); ticking = true; }
  }, { passive: true });
  update();
}
