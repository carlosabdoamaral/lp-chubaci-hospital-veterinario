// Envolve cada .line de [data-split] num span interno para a entrada por máscara.
// O texto continua no mesmo elemento, então leitores de tela leem normalmente.
export function initSplit() {
  document.querySelectorAll('[data-split]').forEach((el) => {
    el.querySelectorAll('.line').forEach((line, i) => {
      const inner = document.createElement('span');
      inner.className = 'line__inner';
      inner.style.setProperty('--delay', `${150 + i * 110}ms`);
      while (line.firstChild) inner.appendChild(line.firstChild);
      line.appendChild(inner);
    });
  });
}
