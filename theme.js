/* A dark-first theme with a durable, explicit visitor preference. */
(() => {
  'use strict';
  const key = 'brad-cline-theme';
  const root = document.documentElement;
  const themeColor = document.querySelector('meta[name="theme-color"]');
  let theme = 'dark';

  try {
    const saved = localStorage.getItem(key);
    if (saved === 'dark' || saved === 'light') theme = saved;
  } catch {
    // Storage may be disabled. Keep the toggle functional for this page.
  }

  function applyTheme(next) {
    theme = next;
    root.dataset.theme = theme;
    if (themeColor) themeColor.content = theme === 'dark' ? '#141b19' : '#f5f7f3';
    const toggle = document.querySelector('.theme-toggle');
    if (toggle) {
      const target = theme === 'dark' ? 'light' : 'dark';
      toggle.textContent = target === 'light' ? 'Light mode' : 'Dark mode';
      toggle.setAttribute('aria-label', 'Switch to ' + target + ' theme');
    }
  }

  // Execute synchronously in the head to avoid a light/dark flash.
  applyTheme(theme);
  document.addEventListener('DOMContentLoaded', () => {
    const toggle = document.querySelector('.theme-toggle');
    if (!toggle) return;
    applyTheme(theme);
    toggle.hidden = false;
    toggle.addEventListener('click', () => {
      applyTheme(theme === 'dark' ? 'light' : 'dark');
      try {
        localStorage.setItem(key, theme);
      } catch {
        // The current page still reflects the selection.
      }
    });
  });
})();
