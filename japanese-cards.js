(function () {
  const art = {
    education: '<path d="M16 57l34-10 40 10-35 12-39-12Zm0 0v8l39 13 35-12v-9M55 69v9M25 45l31-9 34 9-33 11-32-11Zm0 0v8m65-8v8"/><path d="M39 31a17 17 0 0 1 34 0M33 32h46M56 9v5m-20 3 4 4m37-4-4 4"/>',
    gaming: '<g transform="rotate(-12 44 45)"><rect x="18" y="19" width="43" height="56" rx="4"/><circle cx="39" cy="36" r="10"/><path d="M23 59q10-15 20 0t13 0"/></g><g transform="rotate(12 77 48)"><rect x="56" y="21" width="43" height="56" rx="4"/><path d="M76 34c-8-8-13 4-5 8-10 4-2 13 5 7 5 9 14 0 8-7 8-5 1-15-8-8Z"/><circle cx="77" cy="42" r="2"/></g>',
    music: '<path d="M22 30q27-13 54 0v31q-27 14-54 0V30Z"/><ellipse cx="49" cy="30" rx="27" ry="11"/><path d="M22 40l9 20 9-18 10 22 10-22 10 18 6-20M67 17l22-9m-9 18 22-9"/><circle cx="91" cy="7" r="3"/>',
    computer: '<path d="M19 26q37 10 78 0l-4 8q-37 8-70 0l-4-8Zm8 16h62v7H27Zm9 7-3 29h8l4-29m25 0 4 29h8l-3-29M28 70h58"/><path d="M47 14h18m-9-5v11"/>',
    cooking: '<path d="M18 48h80q-5 25-40 29-33-3-40-29Zm7 8q32 16 66 0M33 43q-5-8 4-14t3-14m15 28q-5-8 4-14t3-14m12 28q-5-8 4-14t3-14M74 43l27-30m-20 30 25-27"/>',
    pen: '<path d="M25 73 77 21l9 9-52 52-15 3 6-12Zm0 0 9 9M68 30l9 9m5-23 5-5 10 10-5 5-10-10Z"/><path d="M12 57q12-10 23-7m-18-1q10-9 22-8"/>',
    language: '<path d="M15 67q10-17 21 0 11-17 22 0 11-17 22 0 11-17 23 0M15 77q10-17 21 0 11-17 22 0 11-17 22 0 11-17 23 0"/><path d="m34 18 13 8v16l-13 8-13-8V26l13-8Zm0 0v32m-13-24 26 16m0-16L21 42m46-24 13 8v16l-13 8-13-8V26l13-8Zm0 0v32m-13-24 26 16m0-16L54 42"/>',
    default: '<path d="M21 64q18-39 74-45L61 73 21 64Zm40 9L27 55m34 18L38 42m23 31L51 32m10 41 4-48m-4 48 19-51m-19 51 34-54"/><circle cx="61" cy="73" r="4"/>'
  };
  function motif(card) {
    if (card.classList.contains('timeline-row')) return 'education';
    if (card.classList.contains('language-card')) return 'language';
    const name = (card.querySelector('h3')?.textContent || '').toLowerCase();
    if (/gam(e|ing)/.test(name)) return 'gaming';
    if (/music|song|guitar/.test(name)) return 'music';
    if (/pc|computer|hardware/.test(name)) return 'computer';
    if (/cook|food|bak/.test(name)) return 'cooking';
    if (/pen|draw|art/.test(name)) return 'pen';
    return 'default';
  }
  function decorate() {
    document.querySelectorAll('.timeline-row, .hobby-card, .language-card').forEach(card => {
      if (card.classList.contains('japan-decorated')) return;
      const kind = motif(card);
      const figure = document.createElement('span');
      figure.className = 'japan-art japan-art-' + kind;
      figure.setAttribute('aria-hidden', 'true');
      figure.innerHTML = '<svg viewBox="0 0 120 90" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">' +
        '<circle class="art-sun" cx="91" cy="21" r="15"/>' +
        '<path class="art-wave" d="M4 80q8-10 16 0 8-10 16 0 8-10 16 0 8-10 16 0 8-10 16 0 8-10 16 0 8-10 16 0"/>' +
        art[kind] + '</svg>';
      card.classList.add('japan-decorated');
      card.append(figure);
    });
  }
  let scheduled = false;
  function schedule() {
    if (scheduled) return;
    scheduled = true;
    requestAnimationFrame(() => { scheduled = false; decorate(); });
  }
  decorate();
  new MutationObserver(schedule).observe(document.getElementById('app') || document.body, { childList: true, subtree: true });
})();
