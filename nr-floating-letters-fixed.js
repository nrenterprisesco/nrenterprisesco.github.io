/* NR Enterprises: animate individual characters, not whole headings. */
(() => {
  'use strict';
  const style = document.createElement('style');
  style.textContent = `
    /* Stop the older section reveal from moving the entire heading. */
    .nr-character-heading.nr-reveal, .nr-character-heading.reveal {
      opacity: 1 !important; transform: none !important; filter: none !important;
      animation: none !important; transition: none !important;
    }
    .nr-character-word { display: inline-block; white-space: nowrap; }
    .nr-character { display: inline-block; white-space: pre; }
    @media (prefers-reduced-motion: no-preference) {
      .nr-character { opacity: 0; transform: translateY(24px); filter: blur(2px);
        transition: opacity 1.25s ease, transform 1.25s cubic-bezier(.2,.7,.2,1), filter 1.25s ease;
        transition-delay: calc(var(--char-index) * 85ms); }
      .nr-character-heading.nr-letters-visible .nr-character {
        opacity: 1; transform: translateY(0); filter: blur(0);
      }
    }
    @media (prefers-reduced-motion: reduce) {
      .nr-character { opacity: 1 !important; transform: none !important; filter: none !important; transition: none !important; }
    }
  `;
  document.head.append(style);
  const selectors = ['.hero h1', '#products .section-heading h2', '#about h2', '#contact h2', '.product .info h2'];
  const headings = [...new Set(selectors.flatMap(s => [...document.querySelectorAll(s)]))];
  const ready = [];
  for (const heading of headings) {
    if (heading.querySelector('a, button, img')) continue;
    const text = heading.textContent.replace(/\s+/g, ' ').trim();
    if (!text) continue;
    heading.classList.add('nr-character-heading');
    heading.setAttribute('aria-label', text);
    heading.textContent = '';
    let i = 0;
    for (const part of text.split(/(\s+)/)) {
      if (/^\s+$/.test(part)) { heading.append(document.createTextNode(part)); continue; }
      const word = document.createElement('span');
      word.className = 'nr-character-word';
      word.setAttribute('aria-hidden', 'true');
      for (const character of part) {
        const letter = document.createElement('span');
        letter.className = 'nr-character';
        letter.style.setProperty('--char-index', i++);
        letter.textContent = character;
        word.append(letter);
      }
      heading.append(word);
    }
    ready.push(heading);
  }
  const reveal = heading => heading.classList.add('nr-letters-visible');
  if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    ready.forEach(reveal);
  } else {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) { reveal(entry.target); observer.unobserve(entry.target); }
      });
    }, {threshold: 0.1});
    ready.forEach(h => observer.observe(h));
  }
})();
