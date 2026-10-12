if (!CSS.supports('animation-timeline: scroll()')) {
  window.addEventListener('scroll', () => {
    const doc = document.documentElement;
    const max = doc.scrollHeight - doc.clientHeight;
    const progress = max > 0 ? Math.min(window.scrollY / max, 1) : 0;
    document.body.style.setProperty('--scroll', progress);
  }, { passive: true });
}