(function () {
  var root = document.documentElement;
  var savedTheme;

  try {
    savedTheme = localStorage.getItem('theme');
  } catch (e) {
    // Ignore storage access errors (e.g. restricted browsing mode).
  }

  var prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  root.dataset.theme = savedTheme || (prefersDark ? 'dark' : 'light');

  function updateButton() {
    var btn = document.getElementById('theme');
    if (!btn) return;
    var isDark = root.dataset.theme === 'dark';
    btn.setAttribute('aria-pressed', String(isDark));
    btn.setAttribute('aria-label', isDark ? 'Switch to light theme' : 'Switch to dark theme');
  }

  document.addEventListener('DOMContentLoaded', updateButton);

  document.addEventListener('click', function (e) {
    if (!e.target || e.target.id !== 'theme') return;
    root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    updateButton();

    try {
      localStorage.setItem('theme', root.dataset.theme);
    } catch (err) {
      // Ignore storage write errors.
    }
  });
})();
