(() => {
  if (!('IntersectionObserver' in window)) return;
  const small = matchMedia('(max-width: 899px)');
  document.querySelectorAll('.story').forEach((story) => {
    const st = story.querySelector('.story-stage'), beats = [...story.querySelectorAll('.story-beats .beat')];
    if (!st || !beats.length) return;
    const set = (i) => { st.dataset.step = String(i); beats.forEach((b, k) => b.classList.toggle('is-on', k === i)); };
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
