(function () {
  'use strict';
  var drawer = document.querySelector('[data-drawer]');
  var openBtn = document.querySelector('[data-open]');
  var closeBtn = drawer ? drawer.querySelector('[data-close]') : null;
  var lastFocus = null;
  function openDrawer() {
    if (!drawer) return;
    lastFocus = document.activeElement;
    drawer.classList.add('is-open');
    drawer.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    var f = drawer.querySelector('a, button'); if (f) f.focus();
  }
  function closeDrawer() {
    if (!drawer) return;
    drawer.classList.remove('is-open');
    drawer.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (lastFocus) lastFocus.focus();
  }
  if (openBtn) openBtn.addEventListener('click', openDrawer);
  if (closeBtn) closeBtn.addEventListener('click', closeDrawer);
  if (drawer) {
    drawer.addEventListener('click', function (e) { if (e.target === drawer) closeDrawer(); });
    document.addEventListener('keydown', function (e) {
      if (!drawer.classList.contains('is-open')) return;
      if (e.key === 'Escape') { closeDrawer(); return; }
      if (e.key !== 'Tab') return;
      var f = drawer.querySelectorAll('a[href], button:not([disabled])');
      if (!f.length) return;
      var first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    });
  }
  var rv = document.querySelectorAll('.az-rv');
  if ('IntersectionObserver' in window && rv.length) {
    var io = new IntersectionObserver(function (en) {
      en.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add('is-in'); io.unobserve(x.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    rv.forEach(function (el) { io.observe(el); });
  } else { rv.forEach(function (el) { el.classList.add('is-in'); }); }

  /* конструктор заявки */
  var b = document.querySelector('[data-builder]');
  if (b) {
    var state = { what: 'Отверстие', dir: 'Вертикальное', mat: 'Бетон' };
    var out = b.querySelector('[data-out]');
    var copyBtn = b.querySelector('[data-copy]');
    var groups = { what: '[data-what]', dir: '[data-dir]', mat: '[data-mat]' };
    Object.keys(groups).forEach(function (key) {
      var wrap = b.querySelector(groups[key]);
      if (!wrap) return;
      wrap.querySelectorAll('.az-chip').forEach(function (btn) {
        btn.addEventListener('click', function () {
          wrap.querySelectorAll('.az-chip').forEach(function (x) { x.classList.remove('is-on'); x.setAttribute('aria-pressed', 'false'); });
          btn.classList.add('is-on'); btn.setAttribute('aria-pressed', 'true');
          state[key] = btn.getAttribute('data-val');
          render();
        });
      });
    });
    function render() {
      if (!out) return;
      out.value = 'Здравствуйте! Нужно алмазное сверление.\n' +
        'Что: ' + state.what.toLowerCase() + '.\n' +
        'Расположение: ' + state.dir.toLowerCase() + '.\n' +
        'Материал: ' + state.mat.toLowerCase() + '.\n' +
        'Адрес: \nКогда удобно: ';
    }
    if (copyBtn) {
      copyBtn.addEventListener('click', function () {
        out.select();
        var done = function () { copyBtn.textContent = 'Скопировано'; setTimeout(function () { copyBtn.textContent = 'Скопировать текст'; }, 1800); };
        if (navigator.clipboard) { navigator.clipboard.writeText(out.value).then(done); }
        else { document.execCommand('copy'); done(); }
      });
    }
    render();
  }
})();
