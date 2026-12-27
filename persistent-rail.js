(function () {
  const source = document.querySelector('.garden-cat-scene');
  if (!source || document.querySelector('.persistent-garden-rail')) return;

  const rail = document.createElement('aside');
  rail.className = 'persistent-garden-rail';
  rail.setAttribute('aria-label', 'Reading progress');
  const track = document.createElement('div');
  track.className = 'persistent-garden-track';
  track.setAttribute('role', 'progressbar');
  track.setAttribute('aria-label', 'Page scroll progress');
  track.setAttribute('aria-valuemin', '0');
  track.setAttribute('aria-valuemax', '100');
  const fill = document.createElement('span');
  fill.className = 'persistent-garden-fill';
  const figure = source.cloneNode(true);
  figure.removeAttribute('class');
  figure.setAttribute('class', 'persistent-garden-figure');
  figure.setAttribute('viewBox', '0 0 220 84');
  figure.setAttribute('aria-hidden', 'true');
  figure.removeAttribute('role');
  figure.removeAttribute('aria-label');
  figure.querySelector('.cat-ground')?.remove();
  const names = {
    'cat-walk': 'rail-cat-body',
    'cat-leg-back': 'rail-cat-back',
    'cat-leg-front': 'rail-cat-front'
  };
  Object.entries(names).forEach(([oldName, newName]) => {
    figure.querySelectorAll('.' + oldName).forEach(el => {
      el.setAttribute('class', newName);
    });
  });
  figure.querySelectorAll('[class]').forEach(el => {
    if (!['rail-cat-body', 'rail-cat-back', 'rail-cat-front'].includes(el.getAttribute('class'))) {
      el.removeAttribute('class');
    }
  });
  const percent = document.createElement('span');
  percent.className = 'persistent-garden-percent';
  percent.setAttribute('aria-hidden', 'true');
  track.append(fill, figure);
  rail.append(track, percent);
  document.body.append(rail);
  document.documentElement.classList.add('persistent-rail-ready');

  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let previous = scrollY, frame = 0, reverse = false;
  function update() {
    frame = 0;
    const max = document.documentElement.scrollHeight - innerHeight;
    const fraction = max > 0 ? Math.min(1, Math.max(0, scrollY / max)) : 0;
    const value = Math.round(fraction * 100);
    const travel = Math.max(0, track.clientWidth - figure.getBoundingClientRect().width);
    figure.style.left = (fraction * travel) + 'px';
    figure.style.setProperty('--rail-step', (reduced.matches ? 0 : Math.sin(scrollY / 10) * 18) + 'deg');
    figure.style.setProperty('--rail-step-opposite', (reduced.matches ? 0 : -Math.sin(scrollY / 10) * 18) + 'deg');
    figure.style.transform = reverse ? 'scaleX(-1)' : 'none';
    fill.style.width = (fraction * 100) + '%';
    percent.textContent = value + '%';
    track.setAttribute('aria-valuenow', String(value));
  }
  function schedule() { if (!frame) frame = requestAnimationFrame(update); }
  addEventListener('scroll', () => {
    if (scrollY !== previous) reverse = scrollY < previous;
    previous = scrollY;
    schedule();
  }, { passive: true });
  addEventListener('resize', schedule, { passive: true });
  reduced.addEventListener('change', schedule);
  if ('ResizeObserver' in window) new ResizeObserver(schedule).observe(document.body);
  update();
})();
