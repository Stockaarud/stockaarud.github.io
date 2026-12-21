(() => {
  if (!('IntersectionObserver' in window)) return;
  const small = matchMedia('(max-width: 899px)');
  const calme = matchMedia('(prefers-reduced-motion: reduce)');
  document.querySelectorAll('.story').forEach((story) => {
    const st = story.querySelector('.story-stage'), beats = [...story.querySelectorAll('.story-beats .beat')];
    if (!st || !beats.length) return;
    /* le repère d'étapes : une pastille par étape, cliquable */
    st.removeAttribute('aria-hidden');
    [...st.children].forEach((el) => el.setAttribute('aria-hidden', 'true'));
    const rail = document.createElement('nav');
    rail.className = 'story-rail';
    rail.setAttribute('aria-label', 'Étapes');
    const pts = beats.map((b, k) => {
      const t = (b.querySelector('h3') || {}).textContent || '';
      const p = document.createElement('button');
      p.type = 'button'; p.textContent = String(k + 1);
      p.setAttribute('aria-label', 'Étape ' + (k + 1) + ' : ' + t);
      p.addEventListener('click', () => {
        const r = b.getBoundingClientRect();
        const y = small.matches ? r.top + scrollY + Math.min(40, r.height / 4) - innerHeight * 0.565 : r.top + scrollY + r.height / 2 - innerHeight * 0.49;
        scrollTo({ top: Math.max(0, y), behavior: calme.matches ? 'auto' : 'smooth' });
      });
      rail.appendChild(p);
      return p;
    });
    st.appendChild(rail);
    const set = (i) => {
      st.dataset.step = String(i);
      beats.forEach((b, k) => b.classList.toggle('is-on', k === i));
      pts.forEach((p, k) => { p.classList.toggle('fait', k < i); if (k === i) p.setAttribute('aria-current', 'step'); else p.removeAttribute('aria-current'); });
      rail.style.setProperty('--avance', String(beats.length > 1 ? i / (beats.length - 1) : 1));
    };
    set(0);
    let io;
    const watch = () => {
      if (io) io.disconnect();
      io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) set(beats.indexOf(e.target)); }), { rootMargin: small.matches ? '-56% 0px -43% 0px' : '-48% 0px -50% 0px' });
      beats.forEach((b) => io.observe(b));
    };
    watch(); small.addEventListener('change', watch);
  });
})();
