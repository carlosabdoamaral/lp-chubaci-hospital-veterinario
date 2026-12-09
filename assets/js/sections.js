// Interações das seções de conteúdo.
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// 4. Três cuidados: acordeão (um aberto por vez).
function initCare() {
  const items = [...document.querySelectorAll('.care__item')];
  items.forEach((item) => {
    const btn = item.querySelector('.care__btn');
    btn.addEventListener('click', () => {
      const willOpen = btn.getAttribute('aria-expanded') !== 'true';
      items.forEach((other) => {
        other.classList.remove('is-open');
        other.querySelector('.care__btn').setAttribute('aria-expanded', 'false');
      });
      if (willOpen) {
        item.classList.add('is-open');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });
}

// 2. Manifesto: cada palavra acende conforme a rolagem.
function initManifesto() {
  const el = document.querySelector('[data-paint]');
  if (!el || reduce) return;
  const walk = (node) => {
    [...node.childNodes].forEach((child) => {
      if (child.nodeType === Node.TEXT_NODE) {
        const frag = document.createDocumentFragment();
        child.textContent.split(/(\s+)/).forEach((part) => {
          if (!part) return;
          if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(part)); return; }
          const span = document.createElement('span');
          span.className = 'w';
          span.textContent = part;
          frag.appendChild(span);
        });
        child.replaceWith(frag);
      } else {
        walk(child);
      }
    });
  };
  walk(el);
  const words = [...el.querySelectorAll('.w')];

  let ticking = false;
  const update = () => {
    const r = el.getBoundingClientRect();
    const vh = window.innerHeight;
    // 0 quando o topo entra a 85% da tela, 1 quando o fim passa de 40%.
    const p = Math.min(1, Math.max(0, (vh * 0.85 - r.top) / (r.height + vh * 0.45)));
    const lit = Math.round(p * words.length);
    words.forEach((w, i) => w.classList.toggle('is-lit', i < lit));
    ticking = false;
  };
  window.addEventListener('scroll', () => { if (!ticking) { requestAnimationFrame(update); ticking = true; } }, { passive: true });
  update();
}

// 7. Contadores da trajetória.
function initCounters() {
  const nums = document.querySelectorAll('[data-count]');
  if (!nums.length) return;
  const run = (el) => {
    const target = Number(el.dataset.count);
    const prefix = el.dataset.prefix || '';
    const suffix = el.dataset.suffix || '';
    if (reduce) { el.textContent = prefix + target + suffix; return; }
    const start = performance.now();
    const dur = 1400;
    const step = (now) => {
      const t = Math.min(1, (now - start) / dur);
      const eased = 1 - Math.pow(1 - t, 3);
      el.textContent = prefix + Math.round(target * eased) + suffix;
      if (t < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => { if (e.isIntersecting) { run(e.target); io.unobserve(e.target); } });
  }, { threshold: 0.6 });
  nums.forEach((n) => io.observe(n));
}

// 9. Parallax sutil na foto da fachada.
function initParallax() {
  const wrap = document.querySelector('[data-parallax]');
  if (!wrap || reduce) return;
  const img = wrap.querySelector('img');
  let ticking = false;
  const update = () => {
    const r = wrap.getBoundingClientRect();
    const vh = window.innerHeight;
    if (r.bottom > 0 && r.top < vh) {
      const p = (vh - r.top) / (vh + r.height); // 0 a 1
      img.style.setProperty('--py', `${(p - 0.5) * -14 - 7}%`);
    }
    ticking = false;
  };
  window.addEventListener('scroll', () => { if (!ticking) { requestAnimationFrame(update); ticking = true; } }, { passive: true });
  update();
}

// 9. Mapa só carrega após clique (sem cookies de terceiros antes).
function initMap() {
  const btn = document.querySelector('[data-map-load]');
  if (!btn) return;
  btn.addEventListener('click', () => {
    const box = btn.closest('.map');
    const iframe = document.createElement('iframe');
    iframe.title = 'Mapa: Chubaci Hospital Veterinário, Av. Afonso Delambert Neto, 556, Lagoa da Conceição';
    iframe.loading = 'lazy';
    iframe.referrerPolicy = 'no-referrer-when-downgrade';
    iframe.src = 'https://www.google.com/maps?q=-27.6045576,-48.4689798&z=16&output=embed';
    box.replaceChildren(iframe);
    iframe.focus();
  });
}

// Barra de contato no celular: aparece depois do hero, some no rodapé.
function initContactBar() {
  const bar = document.querySelector('[data-contact-bar]');
  const hero = document.querySelector('.hero');
  const footer = document.querySelector('.site-footer');
  if (!bar || !hero) return;
  let heroOut = false;
  let footerIn = false;
  const sync = () => bar.classList.toggle('is-visible', heroOut && !footerIn);
  new IntersectionObserver(([e]) => { heroOut = !e.isIntersecting; sync(); }).observe(hero);
  if (footer) new IntersectionObserver(([e]) => { footerIn = e.isIntersecting; sync(); }).observe(footer);
}

export function initSections() {
  initCare();
  initManifesto();
  initCounters();
  initParallax();
  initMap();
  initContactBar();
}
