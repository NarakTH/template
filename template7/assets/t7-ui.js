/* =============================================================================
   Template 7 : t7-ui.js  (t7-ui v0.1, preview: what the dashboard needs)  -> window.T7
   Load in <head> WITHOUT defer: the saved theme is applied before first paint.
   -----------------------------------------------------------------------------
   Hooks (no page JS needed):
     data-t7-theme-toggle     button: light <-> dark (localStorage 't7-theme'). The theme opens light
                              for everybody, whatever the computer is set to; dark only when chosen
     data-t7-menu             button: opens/closes the menu (#t7-nav) on narrow screens
     data-t7-pop="id"         button: opens/closes pop-over #id (.t7-pop); outside click / Esc closes
     data-t7-show="id id"     button in a .t7-seg: shows these panels (the chart and its table), hides the
                              panels of its neighbours
     data-t7-tip="name:value|name:value"
                              a note with these lines beside the pointer, or at the element when it has
                              the keyboard focus (give it tabindex="0"). data-t7-tip-title = first line,
                              data-t7-tip-keys="--token,--token" = colour key of line 1, 2 …
     data-t7-demo="message"   click shows a toast (prototype pages only, remove in a real system)
   Icons: <svg class="t7-ic" aria-hidden="true"><use href="#t7-i-NAME"></use></svg>
          the sprite is added to <body> at load; T7.icons lists the names.
   API: T7.theme.get() / T7.theme.set('dark'|'light') · T7.toast('ข้อความ') · T7.show('panelId')
============================================================================= */
(function (window, document) {
  'use strict';
  if (window.T7) return;
  var root = document.documentElement, KEY = 't7-theme';
  function each(sel, fn, ctx) { Array.prototype.forEach.call((ctx || document).querySelectorAll(sel), fn); }
  function byId(id) { return id ? document.getElementById(id) : null; }
  function inside(e, el) { var p = e.composedPath ? e.composedPath() : []; return p.indexOf(el) > -1 || el.contains(e.target); }
  function make(tag, cls, text) { var n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; }

  /* ---------- theme (runs now, in <head>) ---------- */
  var saved = null;
  try { saved = localStorage.getItem(KEY); } catch (e) { /* private mode */ }
  root.setAttribute('data-theme', saved === 'dark' ? 'dark' : 'light');
  function theme() { return root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light'; }
  function setTheme(v) {
    root.setAttribute('data-theme', v === 'dark' ? 'dark' : 'light');
    try { localStorage.setItem(KEY, theme()); } catch (e) { /* private mode */ }
    syncTheme();
  }
  function syncTheme() {
    var dark = theme() === 'dark';
    each('[data-t7-theme-toggle]', function (b) {
      b.setAttribute('aria-pressed', dark ? 'true' : 'false');
      b.setAttribute('aria-label', dark ? 'เปลี่ยนเป็นโหมดสว่าง' : 'เปลี่ยนเป็นโหมดมืด');
      b.title = dark ? 'โหมดสว่าง' : 'โหมดมืด';
    });
  }

  /* ---------- icons: one source, injected as a sprite (24 x 24, stroke = currentColor) ---------- */
  var ICONS = {
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2.5 12h2M19.5 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
    moon: '<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/>',
    bell: '<path d="M6 9.5a6 6 0 1 1 12 0c0 5 2 6.5 2 6.5H4s2-1.5 2-6.5"/><path d="M10 19.5a2 2 0 0 0 4 0"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h10"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.2 2"/>',
    camera: '<path d="M4.5 7.5h3L9 5h6l1.5 2.5h3A1.5 1.5 0 0 1 21 9v9a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 18V9a1.5 1.5 0 0 1 1.5-1.5z"/><circle cx="12" cy="13" r="3.5"/>',
    list: '<path d="M9 6.5h11M9 12h11M9 17.5h11M4.5 6.5h.01M4.5 12h.01M4.5 17.5h.01"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 20c1.5-3.5 4.5-5 8-5s6.5 1.5 8 5"/>',
    'user-plus': '<circle cx="9.5" cy="8" r="4"/><path d="M2.5 20c1.2-3.4 3.8-5 7-5 2.2 0 4.1.8 5.5 2.3M18.5 8.5v6M15.5 11.5h6"/>',
    edit: '<path d="M4 20h4L19 9a2.8 2.8 0 0 0-4-4L4 16z"/><path d="m13.5 6.5 4 4"/>',
    settings: '<path d="M4 7h10M18 7h2M4 17h4M12 17h8"/><circle cx="16" cy="7" r="2"/><circle cx="10" cy="17" r="2"/>',
    book: '<path d="M12 6.5C10 5 7 4.5 3.5 5v13c3.5-.5 6.5 0 8.5 1.5 2-1.5 5-2 8.5-1.5V5C17 4.5 14 5 12 6.5z"/><path d="M12 6.5v13"/>',
    logout: '<path d="M15 4h3a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-3"/><path d="M10 8l-4 4 4 4M6 12h10"/>'
  };
  function sprite() {
    if (byId('t7-sprite') || !document.body) return;
    var s = '<svg xmlns="http://www.w3.org/2000/svg" id="t7-sprite" aria-hidden="true" focusable="false" style="position:absolute;width:0;height:0;overflow:hidden">';
    Object.keys(ICONS).forEach(function (n) { s += '<symbol id="t7-i-' + n + '" viewBox="0 0 24 24">' + ICONS[n] + '</symbol>'; });
    document.body.insertAdjacentHTML('afterbegin', s + '</svg>');
  }

  /* ---------- toast ---------- */
  var toastEl, toastTimer;
  function toast(msg) {
    if (!toastEl) {
      toastEl = make('div', 't7-toast');
      toastEl.setAttribute('role', 'status');
      toastEl.setAttribute('aria-live', 'polite');
      document.body.appendChild(toastEl);
      void toastEl.offsetWidth;                                  /* so that the first note slides in too */
    }
    toastEl.textContent = msg;
    toastEl.classList.add('is-on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove('is-on'); }, 3200);
  }

  /* ---------- pop-overs + menu ---------- */
  function closePops(except, back) {
    each('[data-t7-pop][aria-expanded="true"]', function (b) {
      var p = byId(b.getAttribute('data-t7-pop'));
      if (p === except) return;
      if (p) p.hidden = true;
      b.setAttribute('aria-expanded', 'false');
      if (back) b.focus();
    });
  }
  function togglePop(b) {
    var p = byId(b.getAttribute('data-t7-pop')); if (!p) return;
    var open = p.hidden; closePops(p);
    p.hidden = !open; b.setAttribute('aria-expanded', open ? 'true' : 'false');
  }
  function menuOpen() { var nav = byId('t7-nav'); return !!nav && nav.classList.contains('is-open'); }
  function setMenu(open) {
    var nav = byId('t7-nav'); if (!nav) return;
    nav.classList.toggle('is-open', open);
    each('[data-t7-menu]', function (b) {
      b.setAttribute('aria-expanded', open ? 'true' : 'false');
      b.setAttribute('aria-label', open ? 'ปิดเมนู' : 'เปิดเมนู');
    });
  }

  /* ---------- a choice of views in one sheet ---------- */
  function panels(b) { return b.getAttribute('data-t7-show').split(/\s+/); }
  function pick(btn) {
    var on = panels(btn);
    each('[data-t7-show]', function (b) {
      b.setAttribute('aria-pressed', b === btn ? 'true' : 'false');
      panels(b).forEach(function (id) { var p = byId(id); if (p) p.hidden = on.indexOf(id) < 0; });
    }, btn.closest('.t7-seg') || document);
  }
  function show(id) {
    var btn = null;
    each('[data-t7-show]', function (b) { if (!btn && panels(b).indexOf(id) > -1) btn = b; });
    if (btn) pick(btn);
  }

  /* ---------- the note beside a bar ---------- */
  var tipEl, tipFor = null;
  function hideTip() { if (tipEl) tipEl.hidden = true; tipFor = null; }
  function showTip(el, x, y) {
    if (!tipEl) { tipEl = make('div', 't7-tip'); tipEl.setAttribute('aria-hidden', 'true'); document.body.appendChild(tipEl); }
    if (tipFor !== el) {
      tipFor = el; tipEl.textContent = '';
      var title = el.getAttribute('data-t7-tip-title'), keys = (el.getAttribute('data-t7-tip-keys') || '').split(',');
      if (title) tipEl.appendChild(make('b', '', title));
      el.getAttribute('data-t7-tip').split('|').forEach(function (line, i) {
        var at = line.indexOf(':'), row = make('span'), key = make('i');
        if (keys[i]) key.style.setProperty('--k', 'var(' + keys[i].trim() + ')');
        row.appendChild(key);
        row.appendChild(make('strong', '', line.slice(at + 1).trim()));
        row.appendChild(document.createTextNode(line.slice(0, at).trim()));
        tipEl.appendChild(row);
      });
    }
    tipEl.hidden = false;
    var w = tipEl.offsetWidth, h = tipEl.offsetHeight, vw = root.clientWidth;
    var left = Math.min(Math.max(8, x + 16), vw - w - 8), top = y - h - 14;
    if (top < 8) top = y + 20;
    tipEl.style.transform = 'translate(' + Math.round(left) + 'px,' + Math.round(top) + 'px)';
  }
  function tipTarget(e) { return e.target.closest ? e.target.closest('[data-t7-tip]') : null; }
  document.addEventListener('pointermove', function (e) {
    var el = tipTarget(e);
    if (el) showTip(el, e.clientX, e.clientY); else if (tipFor && tipFor !== document.activeElement) hideTip();
  });
  document.addEventListener('pointerleave', hideTip);
  document.addEventListener('focusin', function (e) {
    var el = tipTarget(e);
    if (!el) { hideTip(); return; }
    var r = (el.querySelector('.t7-bar') || el).getBoundingClientRect();
    showTip(el, Math.min(r.right, root.clientWidth - 180), r.top);
  });
  document.addEventListener('focusout', hideTip);
  window.addEventListener('scroll', hideTip, { passive: true });

  /* ---------- one click handler for every hook ---------- */
  var HOOKS = '[data-t7-theme-toggle],[data-t7-menu],[data-t7-pop],[data-t7-show],[data-t7-demo]';
  document.addEventListener('click', function (e) {
    var t = e.target.closest ? e.target.closest(HOOKS) : null;
    var pop = document.querySelector('.t7-pop:not([hidden])');
    if (pop && !(t && t.hasAttribute('data-t7-pop')) && (!inside(e, pop) || (t && t.hasAttribute('data-t7-demo')))) closePops();
    var nav = byId('t7-nav');
    if (menuOpen() && !(t && t.hasAttribute('data-t7-menu')) && (!inside(e, nav) || (t && t.hasAttribute('data-t7-demo')))) setMenu(false);
    if (!t) return;
    if (t.hasAttribute('data-t7-theme-toggle')) { setTheme(theme() === 'dark' ? 'light' : 'dark'); return; }
    if (t.hasAttribute('data-t7-menu')) { closePops(); setMenu(!menuOpen()); return; }
    if (t.hasAttribute('data-t7-pop')) { setMenu(false); togglePop(t); return; }
    if (t.hasAttribute('data-t7-show')) { pick(t); return; }
    if (t.hasAttribute('data-t7-demo')) { e.preventDefault(); toast(t.getAttribute('data-t7-demo') || 'ตัวอย่างเท่านั้น'); }
  });
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    if (tipFor) { hideTip(); return; }
    if (document.querySelector('[data-t7-pop][aria-expanded="true"]')) { closePops(null, true); return; }
    if (menuOpen()) { setMenu(false); var m = document.querySelector('[data-t7-menu]'); if (m) m.focus(); }
  });

  /* ---------- on load ---------- */
  function init() { sprite(); syncTheme(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();

  window.T7 = { theme: { get: theme, set: setTheme }, toast: toast, show: show, icons: Object.keys(ICONS) };
})(window, document);
