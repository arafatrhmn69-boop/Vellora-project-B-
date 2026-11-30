/* =========================================================================
   VELLORA — js/theme.js
   -------------------------------------------------------------------------
   Night (dark) / Day (light) theme changer for EVERY page.

   How it works:
     1. This file is loaded in <head>, BEFORE the stylesheet paints, so the
        saved theme is applied instantly — no flash of the wrong theme.
     2. The choice is saved in localStorage ("vellora_theme") and remembered
        on every page, including the admin panel.
     3. Every button with [data-theme-toggle] flips the theme. The button's
        icon + label are swapped by CSS (see css/style.css).
     4. If the visitor has never chosen, the admin's default
        ("vellora_default_theme", set in admin.html → Settings) is used,
        otherwise the classic Vellora night look.

   Public API (used by admin.js):
     VelloraTheme.get()    -> 'dark' | 'light'
     VelloraTheme.set(t)   -> save + apply
     VelloraTheme.toggle() -> flip
   Event: 'vellora:theme' is fired on document whenever the theme changes.
   ========================================================================= */
(function () {
  'use strict';

  var KEY = 'vellora_theme';
  var DEFAULT_KEY = 'vellora_default_theme';

  function read(key) {
    try { return localStorage.getItem(key); } catch (e) { return null; }
  }

  function savedTheme() {
    var t = read(KEY) || read(DEFAULT_KEY) || 'dark';
    return t === 'light' ? 'light' : 'dark';
  }

  function apply(theme) {
    var root = document.documentElement;
    root.dataset.theme = theme;

    // keep the browser chrome (mobile address bar) in step with the theme
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', theme === 'light' ? '#FAF8F2' : '#0C0C0D');

    document.querySelectorAll('[data-theme-toggle]').forEach(function (btn) {
      btn.setAttribute('aria-pressed', theme === 'light' ? 'true' : 'false');
    });

    document.dispatchEvent(new CustomEvent('vellora:theme', { detail: { theme: theme } }));
  }

  /* Apply immediately — this script sits in <head>, before first paint. */
  apply(savedTheme());

  window.VelloraTheme = {
    get: function () { return document.documentElement.dataset.theme; },
    set: function (theme) {
      theme = theme === 'light' ? 'light' : 'dark';
      try { localStorage.setItem(KEY, theme); } catch (e) { /* private mode */ }
      apply(theme);
    },
    toggle: function () {
      this.set(this.get() === 'light' ? 'dark' : 'light');
    },

    /* The default a first-time visitor sees (set from the admin panel). */
    defaultOf: function () {
      return read(DEFAULT_KEY) === 'light' ? 'light' : 'dark';
    },
    setDefault: function (theme) {
      theme = theme === 'light' ? 'light' : 'dark';
      try { localStorage.setItem(DEFAULT_KEY, theme); } catch (e) {}
    },
    /* Forget the visitor's personal choice so the admin default applies. */
    clearChoice: function () {
      try { localStorage.removeItem(KEY); } catch (e) {}
    }
  };

  /* Wire up every toggle button once the DOM is ready. */
  function wire() {
    document.querySelectorAll('[data-theme-toggle]').forEach(function (btn) {
      if (btn.dataset.themeWired) return;   // never double-bind
      btn.dataset.themeWired = '1';
      btn.addEventListener('click', function () { window.VelloraTheme.toggle(); });
    });

    /* Enable the smooth colour-flip transition only after first paint,
       so the initial page load never animates. */
    (window.requestAnimationFrame || function (f) { setTimeout(f, 0); })(function () {
      document.documentElement.classList.add('theme-ready');
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', wire);
  } else {
    wire(); // script was loaded late — wire straight away
  }

  /* Keep open tabs in sync: change the theme in one tab, all tabs follow. */
  window.addEventListener('storage', function (e) {
    if (e.key === KEY && (e.newValue === 'light' || e.newValue === 'dark')) apply(e.newValue);
  });
})();
