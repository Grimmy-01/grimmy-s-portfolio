(function () {
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const finePointer = matchMedia('(hover: hover) and (pointer: fine)');
  const root = document.documentElement;
  const cursor = document.createElement('div');
  cursor.className = 'garden-cursor';
  cursor.setAttribute('aria-hidden', 'true');
  const image = document.createElement('img');
  image.alt = '';
  cursor.append(image);
  document.body.append(cursor);

  const frames = Array.from({ length: 12 }, (_, i) =>
    '/assets/cursor/frame-' + String(i).padStart(2, '0') + '.png');
  const flower = '/assets/cursor/flower.png';
  const preload = [...frames, flower].map(src => {
    const item = new Image();
    item.src = src;
    return item;
  });
  let active = false, interactive = false, frame = -1, animation = 0;
  function animate(time) {
    if (!active || interactive || reducedMotion.matches) { animation = 0; return; }
    const next = Math.floor(time / 100) % frames.length;
    if (next !== frame) {
      frame = next;
      image.src = preload[next].complete && preload[next].naturalWidth ? frames[next] : frames[0];
    }
    animation = requestAnimationFrame(animate);
  }
  function hideCursor() {
    active = false;
    root.classList.remove('garden-cursor-active');
    cursor.classList.remove('is-visible', 'is-interactive');
    if (animation) cancelAnimationFrame(animation);
    animation = 0;
  }
  document.addEventListener('pointermove', event => {
    if (event.pointerType !== 'mouse' || !finePointer.matches ||
        !preload[0].complete || !preload[0].naturalWidth ||
        !preload[12].complete || !preload[12].naturalWidth ||
        event.target.closest('input, textarea, select, dialog, [contenteditable], [data-native-cursor]')) {
      hideCursor(); return;
    }
    const nextInteractive = Boolean(event.target.closest('a, button, label, summary, [role="button"]'));
    if (!active || nextInteractive !== interactive) {
      interactive = nextInteractive;
      image.src = interactive ? flower : frames[0];
      frame = -1;
      cursor.classList.toggle('is-interactive', interactive);
    }
    active = true;
    cursor.style.transform = 'translate3d(' + event.clientX + 'px,' + event.clientY + 'px,0)';
    cursor.classList.add('is-visible');
    root.classList.add('garden-cursor-active');
    if (!interactive && !reducedMotion.matches && !animation) animation = requestAnimationFrame(animate);
  }, { passive: true });
  document.addEventListener('pointerout', event => { if (!event.relatedTarget) hideCursor(); });
  addEventListener('blur', hideCursor);
  finePointer.addEventListener('change', hideCursor);
  reducedMotion.addEventListener('change', hideCursor);

  const cat = document.querySelector('.garden-cat');
  const pause = document.querySelector('.garden-cat-toggle');
  let paused = false;
  try { paused = localStorage.getItem('gardenCatPaused') === 'true'; } catch {}
  function syncPause() {
    if (!cat || !pause) return;
    cat.classList.toggle('is-paused', paused);
    pause.textContent = paused ? 'Play' : 'Pause';
    pause.setAttribute('aria-label', paused ? 'Play cat animation' : 'Pause cat animation');
    pause.setAttribute('aria-pressed', String(paused));
  }
  syncPause();
  pause?.addEventListener('click', () => {
    paused = !paused;
    syncPause();
    try { localStorage.setItem('gardenCatPaused', String(paused)); } catch {}
  });

  const progress = document.querySelector('.scroll-progress');
  function updateProgress() {
    if (!progress) return;
    const max = document.documentElement.scrollHeight - innerHeight;
    progress.style.width = (max > 0 ? Math.min(100, Math.max(0, scrollY / max * 100)) : 0) + '%';
  }
  addEventListener('scroll', updateProgress, { passive: true });
  addEventListener('resize', updateProgress, { passive: true });
  if ('ResizeObserver' in window) new ResizeObserver(updateProgress).observe(document.body);
  updateProgress();

  const dialog = document.querySelector('#coffee-dialog');
  const open = document.querySelector('#coffee-open');
  const close = document.querySelector('.coffee-close');
  open?.addEventListener('click', () => {
    if (dialog && !dialog.open) { hideCursor(); dialog.showModal(); }
  });
  close?.addEventListener('click', () => dialog?.close());
  dialog?.addEventListener('click', event => {
    if (event.target === dialog) {
      const bounds = dialog.getBoundingClientRect();
      if (event.clientX < bounds.left || event.clientX > bounds.right ||
          event.clientY < bounds.top || event.clientY > bounds.bottom) dialog.close();
    }
  });
  dialog?.addEventListener('close', () => open?.focus());
})();
