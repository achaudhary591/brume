/* Light/dark theme. Runs in <head> so the saved choice applies before the page paints.
   Without JavaScript the site follows the system setting (prefers-color-scheme) and the toggle stays hidden. */
(function () {
  var KEY = 'brume-theme';
  var root = document.documentElement;
  var system = window.matchMedia('(prefers-color-scheme: light)');
  function saved() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function apply(theme) {
    root.setAttribute('data-theme', theme);
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', theme === 'light' ? '#f7f7fc' : '#07070d');
    var buttons = document.querySelectorAll('.theme-toggle');
    for (var i = 0; i < buttons.length; i++) {
      buttons[i].setAttribute('aria-label', theme === 'light' ? 'Switch to dark theme' : 'Switch to light theme');
      buttons[i].setAttribute('title', theme === 'light' ? 'Dark theme' : 'Light theme');
    }
  }
  var initial = saved();
  apply(initial === 'light' || initial === 'dark' ? initial : (system.matches ? 'light' : 'dark'));
  system.addEventListener('change', function (e) { if (!saved()) apply(e.matches ? 'light' : 'dark'); });
  document.addEventListener('DOMContentLoaded', function () {
    var buttons = document.querySelectorAll('.theme-toggle');
    for (var i = 0; i < buttons.length; i++) {
      buttons[i].hidden = false;
      buttons[i].addEventListener('click', function () {
        var next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
        try { localStorage.setItem(KEY, next); } catch (e) { /* private mode: still switch for this page */ }
        apply(next);
      });
    }
    apply(root.getAttribute('data-theme'));
  });
})();
