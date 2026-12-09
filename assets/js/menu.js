// Menu em tela cheia: diálogo modal com foco preso, Esc fecha, foco volta ao botão.
export function initMenu() {
  const menu = document.querySelector('[data-menu]');
  const openBtn = document.querySelector('[data-menu-open]');
  if (!menu || !openBtn) return;

  const closeBtn = menu.querySelector('[data-menu-close]');
  const focusables = () => [...menu.querySelectorAll('a[href], button:not([disabled])')];
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');

  function open() {
    menu.hidden = false;
    requestAnimationFrame(() => menu.classList.add('is-open'));
    openBtn.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
    document.querySelector('main').inert = true;
    ['header.site-header', 'footer', '[data-contact-bar]'].forEach((q) => { const el = document.querySelector(q); if (el) el.inert = true; });
    closeBtn.focus();
  }

  function close({ restoreFocus = true } = {}) {
    menu.classList.remove('is-open');
    openBtn.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
    document.querySelector('main').inert = false;
    const hide = () => { menu.hidden = true; };
    if (reduce.matches) hide(); else setTimeout(hide, 700);
    if (restoreFocus) openBtn.focus();
    ['header.site-header', 'footer', '[data-contact-bar]'].forEach((q) => { const el = document.querySelector(q); if (el) el.inert = false; });
  }

  openBtn.addEventListener('click', open);
  closeBtn.addEventListener('click', () => close());
  menu.querySelectorAll('[data-menu-link]').forEach((a) => {
    a.addEventListener('click', () => {
      close({ restoreFocus: false });
      const target = document.querySelector(a.getAttribute('href'));
      if (target) { target.setAttribute('tabindex', '-1'); target.focus({ preventScroll: true }); }
    });
  });

  menu.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { close(); return; }
    if (e.key !== 'Tab') return;
    const list = focusables();
    const first = list[0];
    const last = list[list.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });
}
