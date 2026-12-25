(function () {
  var root = document.documentElement;
  var savedTheme = null;

  try {
    savedTheme = localStorage.getItem('theme');
  } catch (e) {
    // Storage may be blocked in restricted browsing modes.
  }

  // Dark-first default unless the user explicitly chose light mode.
  var initialTheme = savedTheme === 'light' || savedTheme === 'dark' ? savedTheme : 'dark';
  root.setAttribute('data-theme', initialTheme);

  function syncThemeButton() {
    var btn = document.getElementById('theme');
    if (!btn) return;
    var isDark = root.getAttribute('data-theme') === 'dark';
    btn.setAttribute('aria-pressed', String(isDark));
    btn.setAttribute('aria-label', isDark ? 'Switch to light theme' : 'Switch to dark theme');
    var label = btn.querySelector('.theme-label');
    if (label) {
      label.textContent = isDark ? 'Light' : 'Dark';
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', syncThemeButton);
  } else {
    syncThemeButton();
  }

  document.addEventListener('click', function (e) {
    var btn = e.target && e.target.closest ? e.target.closest('#theme') : null;
    if (!btn) return;
    var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    syncThemeButton();

    try {
      localStorage.setItem('theme', next);
    } catch (err) {
      // Ignore storage write errors.
    }
  });
})();
