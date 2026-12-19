(function () {
  var PAGES = ['idea', 'data', 'results', 'conclusion'];
  var TITLES = { idea: 'Idea', data: 'Data', results: 'Results', conclusion: 'Conclusion' };
  var root = document.documentElement;

  function show(page) {
    if (PAGES.indexOf(page) === -1) page = 'idea';
    document.querySelectorAll('.page').forEach(function (el) {
      el.hidden = el.getAttribute('data-page') !== page;
    });
    document.querySelectorAll('.nav a').forEach(function (a) {
      if (a.getAttribute('data-page') === page) a.setAttribute('aria-current', 'page');
      else a.removeAttribute('aria-current');
    });
    document.title = page === 'idea' ? 'Commute & Sleep' : TITLES[page] + ' · Commute & Sleep';
  }

  function route(scroll) {
    var page = (location.hash || '#idea').slice(1);
    show(page);
    if (scroll) window.scrollTo({ top: 0, behavior: 'instant' });
  }

  window.addEventListener('hashchange', function () { route(true); });
  route(false);

  // Theme: follows the system until the user picks one.
  var mq = window.matchMedia('(prefers-color-scheme: dark)');
  function isDark() {
    var t = root.getAttribute('data-theme');
    return t ? t === 'dark' : mq.matches;
  }
  function paint() {
    root.classList.toggle('is-dark', isDark());
    var btn = document.querySelector('.theme');
    if (btn) btn.setAttribute('aria-label', isDark() ? 'Switch to light mode' : 'Switch to dark mode');
  }
  document.querySelector('.theme').addEventListener('click', function () {
    var next = isDark() ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    try { localStorage.setItem('cs-theme', next); } catch (e) {}
    paint();
  });
  if (mq.addEventListener) mq.addEventListener('change', paint);
  paint();
})();
