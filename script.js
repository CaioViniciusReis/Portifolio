(function () {
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Fade de entrada da página
  requestAnimationFrame(function () {
    document.body.classList.add('is-loaded');
  });

  // Marca o link da página atual no menu
  var current = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('nav a').forEach(function (a) {
    if (a.getAttribute('href') === current) a.setAttribute('aria-current', 'page');
  });

  // Fade de saída ao trocar de página
  document.querySelectorAll('a[href$=".html"]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      if (reduceMotion || a.target === '_blank' || e.ctrlKey || e.metaKey || e.shiftKey) return;
      e.preventDefault();
      document.body.classList.add('is-leaving');
      setTimeout(function () { location.href = a.href; }, 280);
    });
  });

  // Volta do cache do navegador (botão voltar) sem ficar invisível
  window.addEventListener('pageshow', function (e) {
    if (e.persisted) {
      document.body.classList.remove('is-leaving');
      document.body.classList.add('is-loaded');
    }
  });

  // Fade ao rolar
  var items = document.querySelectorAll('.fade-in');
  if (reduceMotion || !('IntersectionObserver' in window)) {
    items.forEach(function (el) { el.classList.add('is-visible'); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    items.forEach(function (el) { io.observe(el); });
  }

  // Texto digitando no topo da página inicial
  var role = document.querySelector('[data-typed]');
  if (role) {
    var phrases = role.getAttribute('data-typed').split('|');
    var textEl = role.querySelector('.text');
    if (reduceMotion) {
      textEl.textContent = phrases[0];
      return;
    }
    var p = 0, i = 0, deleting = false;
    (function tick() {
      var phrase = phrases[p];
      i += deleting ? -1 : 1;
      textEl.textContent = phrase.slice(0, i);
      var wait = deleting ? 35 : 70;
      if (!deleting && i === phrase.length) { deleting = true; wait = 1800; }
      else if (deleting && i === 0) { deleting = false; p = (p + 1) % phrases.length; wait = 400; }
      setTimeout(tick, wait);
    })();
  }
})();
