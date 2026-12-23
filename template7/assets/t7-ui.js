/* =============================================================================
   Template 7 : t7-ui.js  (t7-ui v1.0)  -> window.T7
   Load in <head> WITHOUT defer: the saved theme is applied before first paint.
   -----------------------------------------------------------------------------
   Hooks (no page JS needed):
   shell
     data-t7-theme-toggle     button: light <-> dark (localStorage 't7-theme'). The theme opens light
                              for everybody, whatever the computer is set to; dark only when chosen
     data-t7-menu             button: opens/closes the menu (#t7-nav) on narrow screens
     data-t7-pop="id"         button: opens/closes pop-over #id (.t7-pop); outside click / Esc closes
   figures
     data-t7-show="id id"     button in a .t7-seg: shows these panels (the chart and its table), hides the
                              panels of its neighbours
     data-t7-tip="name:value|name:value"
                              a note with these lines beside the pointer, or at the element when it has
                              the keyboard focus (give it tabindex="0"). data-t7-tip-title = first line,
                              data-t7-tip-keys="--token,--token" = colour key of line 1, 2 …
   lists
     data-t7-filters="listId" group of buttons, each data-t7-filter="key" ("all" = no limit) and, if known,
                              data-t7-total="26" (how many there are in all, not only on this page)
       data-t7-paint="id"     on the group: sheet #id takes the colour class of the pressed button
       data-t7-param="show"   on the group: list.html?show=key presses that button, and pressing one
                              writes it into the address (Back and reload keep the view)
     data-t7-search="listId"  input: text search inside the rows. If it has a name (q), list.html?q=words
                              fills it, and what one types is written into the address
     data-t7-match="listId"   select: keeps rows whose data-t7-kind holds the selected value
     data-t7-clear="listId"   button: resets the buttons, search and selects of that list
       rows = elements with data-t7-kind="word word …" inside #listId
       [data-t7-result="listId"]  gets "แสดง 5 จาก 15 ใบ" / "พบ 2 ใบ" (data-t7-unit = "ใบ")
       [data-t7-empty="listId"]   is shown when nothing matches
       [data-t7-pages="listId"]   page numbers, data-t7-size="20" = rows on a page: a number
                              (data-t7-page="3") that is not needed is hidden, and all of them when one page is enough
     data-t7-check="listId"   row checkbox; data-t7-check-all="listId" = the one in the table head
       [data-t7-bulk="listId"]    bar shown while rows are ticked ([data-t7-bulk-count] inside)
       data-t7-bulk-clear="listId" unticks every row. A row that a filter hides is unticked too
   forms
     data-t7-validate         <form novalidate>: checks [required], [pattern], type=email
       data-t7-ok="msg"  note on success    data-t7-next="url"  go there on success
       data-t7-reset     empty the form after success
       [data-t7-summary] (inside the form) lists the errors as links
       data-t7-msg / data-t7-msg-format on a control = own error texts
     data-t7-progress="formId"  list of links a[href="#sectionId"]: a link gets .is-done when every
                              required control in its section is filled, and aria-current while its
                              section is on screen
     data-t7-counter          input/textarea with maxlength: fills .t7-field__count "n/max"
     data-t7-files="5"        input type=file multiple: at most 5 pictures (data-t7-mb="5" = MB each), shown
                              as small photos in .t7-thumbs of the same field, each with a remove button
     data-t7-date="YYYY-MM-DD"  .t7-date-in box: Thai (Buddhist-era) calendar; value = demo "today"
                              (leave it empty in a real system = the real today)
       data-t7-from="today"   the first day one may choose: "today" or YYYY-MM-DD. Earlier days are
                              greyed out, and typing one gives an error
     data-t7-combo            on <select>: adds a box to type and search the options
                              (optgroup = heading; the real select keeps name/value/required)
     data-t7-reveal="inputId" button: show / hide a password
     data-t7-autosave="statusId"  form: shows "กำลังบันทึก…" then "บันทึกฉบับร่างแล้ว HH:MM น."
   other
     data-t7-open="dialogId"  button: opens <dialog class="t7-dialog">; [data-t7-close] closes it
     data-t7-zoom="group"     link to a picture: opens it large over the page; the arrows go through the
                              pictures of the same group, the text of the link is the caption
     data-t7-print            button: window.print()
     data-t7-fit              on .t7-a4 (A4 paper): shrinks it to fit narrow screens
     data-t7-demo="message"   click shows a toast (prototype pages only, remove in a real system)
     Ctrl/Cmd + K             puts the cursor in the first [data-t7-search]
     page.html#fieldId        puts the cursor in that field
   Icons: <svg class="t7-ic" aria-hidden="true"><use href="#t7-i-NAME"></use></svg>
          the sprite is added to <body> at load; T7.icons lists the names.
   API: T7.theme.get() / T7.theme.set('dark'|'light') · T7.toast('ข้อความ') · T7.show('panelId')
        T7.filter(listId) · T7.checks(listId) · T7.validate(form) · T7.progress(formId)
        T7.date.format(d) / T7.date.parse('16/05/2568') · T7.combo.init(select) / T7.combo.sync()
============================================================================= */
(function (window, document) {
  'use strict';
  if (window.T7) return;
  var root = document.documentElement, KEY = 't7-theme';
  function each(sel, fn, ctx) { Array.prototype.forEach.call((ctx || document).querySelectorAll(sel), fn); }
  function byId(id) { return id ? document.getElementById(id) : null; }
  function inside(e, el) { var p = e.composedPath ? e.composedPath() : []; return p.indexOf(el) > -1 || el.contains(e.target); }
  function make(tag, cls, text) { var n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; }
  function icon(name) { return '<svg class="t7-ic" aria-hidden="true"><use href="#t7-i-' + name + '"></use></svg>'; }
  function fire(el, type) { el.dispatchEvent(new Event(type, { bubbles: true })); }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function plain(s) { return String(s).replace(/\s+/g, ' ').trim().toLowerCase(); }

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
    x: '<path d="M6 6l12 12M18 6 6 18"/>',
    check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
    'chev-d': '<path d="m6 9 6 6 6-6"/>',
    'chev-l': '<path d="m15 6-6 6 6 6"/>',
    'chev-r': '<path d="m9 6 6 6-6 6"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    'arrow-l': '<path d="M19 12H5M11 6l-6 6 6 6"/>',
    alert: '<path d="M10.3 4.1 2.6 17.5A2 2 0 0 0 4.3 20.5h15.4a2 2 0 0 0 1.7-3L13.7 4.1a2 2 0 0 0-3.4 0z"/><path d="M12 9.5v4M12 17h.01"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5.5M12 7.5h.01"/>',
    help: '<circle cx="12" cy="12" r="9"/><path d="M9.6 9.4a2.5 2.5 0 1 1 3.6 2.3c-.7.4-1.2.9-1.2 1.7v.6M12 17h.01"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.2 2"/>',
    cal: '<rect x="3.5" y="5" width="17" height="15.5" rx="3"/><path d="M8 3v4M16 3v4M3.5 10h17"/>',
    camera: '<path d="M4.5 7.5h3L9 5h6l1.5 2.5h3A1.5 1.5 0 0 1 21 9v9a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 18V9a1.5 1.5 0 0 1 1.5-1.5z"/><circle cx="12" cy="13" r="3.5"/>',
    image: '<rect x="3.5" y="4.5" width="17" height="15" rx="3"/><circle cx="9" cy="9.5" r="1.6"/><path d="m3.5 17 5-5 4 4 2.5-2.5 5 5"/>',
    clip: '<path d="m20 11.5-8 8a5 5 0 0 1-7-7l8.5-8.5a3.3 3.3 0 0 1 4.7 4.7l-8.5 8.5a1.7 1.7 0 0 1-2.4-2.4L15 7"/>',
    list: '<path d="M9 6.5h11M9 12h11M9 17.5h11M4.5 6.5h.01M4.5 12h.01M4.5 17.5h.01"/>',
    home: '<path d="M3.5 11 12 4l8.5 7"/><path d="M5.5 9.5V20h13V9.5M10 20v-5.5h4V20"/>',
    doc: '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h4"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 20c1.5-3.5 4.5-5 8-5s6.5 1.5 8 5"/>',
    users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.8-3.3 3.3-5 6.5-5s5.7 1.7 6.5 5"/><path d="M15.5 4.8a3.5 3.5 0 0 1 0 6.4M17.5 14.6c2.1.6 3.4 2.4 4 5.4"/>',
    'user-plus': '<circle cx="9.5" cy="8" r="4"/><path d="M2.5 20c1.2-3.4 3.8-5 7-5 2.2 0 4.1.8 5.5 2.3M18.5 8.5v6M15.5 11.5h6"/>',
    phone: '<path d="M5 4h3.5l2 5-2.4 1.5a11 11 0 0 0 5.4 5.4L15 13.5l5 2V19a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/>',
    message: '<path d="M4.5 5h15a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H9.5l-5 4V6a1 1 0 0 1 1-1z"/>',
    send: '<path d="M21 3 10.5 13.5M21 3l-6.5 18-4-7.5L3 9.5z"/>',
    edit: '<path d="M4 20h4L19 9a2.8 2.8 0 0 0-4-4L4 16z"/><path d="m13.5 6.5 4 4"/>',
    save: '<path d="M5 4h11l3 3v12a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1z"/><path d="M8.5 4v4.5h6V4M8 20v-6h8v6"/>',
    trash: '<path d="M4 7h16M9.5 7V4.5h5V7M6 7l1 13h10l1-13M10 11v5.5M14 11v5.5"/>',
    download: '<path d="M12 4v11M7 10.5l5 5 5-5M4.5 20h15"/>',
    upload: '<path d="M12 16V5M7 9.5l5-5 5 5M4.5 20h15"/>',
    printer: '<path d="M7 9V3.5h10V9"/><rect x="3" y="9" width="18" height="8" rx="2"/><path d="M7 14h10v6.5H7z"/>',
    refresh: '<path d="M20 11a8 8 0 0 0-14.6-4.5L4 8M4 4v4h4M4 13a8 8 0 0 0 14.6 4.5L20 16M20 20v-4h-4"/>',
    settings: '<path d="M4 7h10M18 7h2M4 17h4M12 17h8"/><circle cx="16" cy="7" r="2"/><circle cx="10" cy="17" r="2"/>',
    book: '<path d="M12 6.5C10 5 7 4.5 3.5 5v13c3.5-.5 6.5 0 8.5 1.5 2-1.5 5-2 8.5-1.5V5C17 4.5 14 5 12 6.5z"/><path d="M12 6.5v13"/>',
    lock: '<rect x="5" y="10.5" width="14" height="10" rx="2.5"/><path d="M8.5 10.5V7.5a3.5 3.5 0 0 1 7 0v3"/>',
    shield: '<path d="M12 3 19.5 6v5.5c0 4.6-3.2 8.3-7.5 9.5-4.3-1.2-7.5-4.9-7.5-9.5V6z"/><path d="m8.8 12 2.3 2.3 4.2-4.4"/>',
    eye: '<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3"/>',
    'eye-off': '<path d="M3 3l18 18M10.6 5.6A9.5 9.5 0 0 1 12 5.5c6 0 9.5 6.5 9.5 6.5a16 16 0 0 1-3 3.8M6.6 6.7A16 16 0 0 0 2.5 12S6 18.5 12 18.5a9 9 0 0 0 4.9-1.4M9.9 9.9a3 3 0 0 0 4.2 4.2"/>',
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
    }
    var home = document.querySelector('dialog[open]') || document.body;     /* above an open dialog, not behind it */
    if (toastEl.parentNode !== home) { home.appendChild(toastEl); void toastEl.offsetWidth; }   /* so that the first note slides in too */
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

  /* ---------- lists: index flags + search + selects ---------- */
  function filterList(id) {
    var list = byId(id); if (!list) return 0;
    var need = [], total = null, narrowed = false, shown = 0;
    each('[data-t7-filters="' + id + '"]', function (g) {
      var on = g.querySelector('[data-t7-filter][aria-pressed="true"]'), k = on ? on.getAttribute('data-t7-filter') : 'all';
      if (k && k !== 'all') need.push(k);
      if (on && on.hasAttribute('data-t7-total')) total = +on.getAttribute('data-t7-total');
    });
    each('[data-t7-match="' + id + '"]', function (s) { if (s.value) { need.push(s.value); narrowed = true; } });
    var box = document.querySelector('[data-t7-search="' + id + '"]'), q = box ? plain(box.value) : '';
    if (q) narrowed = true;
    each('[data-t7-kind]', function (row) {
      var kinds = ' ' + row.getAttribute('data-t7-kind') + ' ';
      var ok = need.every(function (k) { return kinds.indexOf(' ' + k + ' ') > -1; }) && (!q || plain(row.textContent).indexOf(q) > -1);
      row.hidden = !ok;
      if (ok) shown++; else each('[data-t7-check]', function (c) { c.checked = false; }, row);   /* nothing is done to a row that cannot be seen */
    }, list);
    each('[data-t7-result="' + id + '"]', function (el) {
      var unit = ' ' + (el.getAttribute('data-t7-unit') || 'รายการ');
      el.textContent = narrowed || total === null ? 'พบ ' + shown + unit : 'แสดง ' + shown + ' จาก ' + total + unit;
    });
    each('[data-t7-pages="' + id + '"]', function (el) {
      var n = total === null ? Infinity : Math.ceil(total / (+el.getAttribute('data-t7-size') || shown || 1));
      el.hidden = narrowed || n < 2;
      each('[data-t7-page]', function (li) { li.hidden = +li.getAttribute('data-t7-page') > n; }, el);
    });
    each('[data-t7-empty="' + id + '"]', function (el) { el.hidden = shown > 0; });
    if (document.querySelector('[data-t7-check="' + id + '"]')) syncChecks(id);
    return shown;
  }
  /* the view stands in the address, so Back and Reload bring it back */
  function keep(name, value) {
    if (!name) return;
    try {
      var u = new URL(window.location.href);
      if (value) u.searchParams.set(name, value); else u.searchParams.delete(name);
      if (u.href !== window.location.href) window.history.replaceState(window.history.state, '', u);
    } catch (e) { /* a page opened from a file */ }
  }
  function keepSearch(i, now) {
    clearTimeout(i.t7keep);
    i.t7keep = setTimeout(function () { keep(i.name, i.value.trim()); }, now ? 0 : 400);
  }
  var TONES = ['sky', 'sun', 'grape', 'mint', 'peach', 'coral', 'aqua', 'lime', 'indigo', 'pink', 'plain'];
  function pressFilter(btn, quiet) {
    var g = btn.closest('[data-t7-filters]'); if (!g) return;
    each('[data-t7-filter]', function (b) { b.setAttribute('aria-pressed', b === btn ? 'true' : 'false'); }, g);
    var sheet = byId(g.getAttribute('data-t7-paint'));
    if (sheet) TONES.forEach(function (t) { sheet.classList.toggle('t7-' + t, btn.classList.contains('t7-' + t)); });
    var key = btn.getAttribute('data-t7-filter');
    if (!quiet) keep(g.getAttribute('data-t7-param'), key === 'all' ? '' : key);
  }
  function clearList(id) {
    each('[data-t7-filters="' + id + '"]', function (g) { var all = g.querySelector('[data-t7-filter="all"]'); if (all) pressFilter(all); });
    each('[data-t7-search="' + id + '"],[data-t7-match="' + id + '"]', function (i) { i.value = ''; if (i.t7combo) i.t7combo.sync(); if (i.hasAttribute('data-t7-search')) keepSearch(i, true); });
    filterList(id);
  }

  /* ---------- row selection + the bar for the ticked rows ---------- */
  function syncChecks(id) {
    var boxes = [].slice.call(document.querySelectorAll('[data-t7-check="' + id + '"]'));
    var seen = boxes.filter(function (b) { return !b.closest('[hidden]'); }), on = seen.filter(function (b) { return b.checked; }).length;
    boxes.forEach(function (b) { var row = b.closest('tr,li'); if (row) row.classList.toggle('is-selected', b.checked); });
    each('[data-t7-check-all="' + id + '"]', function (a) { a.checked = on > 0 && on === seen.length; a.indeterminate = on > 0 && on < seen.length; });
    each('[data-t7-bulk="' + id + '"]', function (bar) {
      bar.hidden = !on;
      each('[data-t7-bulk-count]', function (c) { c.textContent = on; }, bar);
    });
    return on;
  }

  /* ---------- form validation ---------- */
  function fieldOf(c) { return c.closest('.t7-field') || c.parentNode; }
  function labelOf(f) {
    var l = f.querySelector('.t7-field__label'); if (!l) return '';
    var c = l.cloneNode(true); each('.t7-req,.t7-opt', function (x) { x.remove(); }, c);
    return c.textContent.trim();
  }
  function isEmpty(c, form) {
    if (c.type === 'radio') return !(form || document).querySelector('input[name="' + c.name + '"]:checked');
    if (c.type === 'checkbox') return !c.checked;
    if (c.type === 'file') return !(c.files && c.files.length);
    return !c.value.trim();
  }
  function msgFor(c, form) {
    var picks = c.tagName === 'SELECT' || c.type === 'radio' || c.type === 'checkbox';
    if (isEmpty(c, form)) return c.required ? (c.getAttribute('data-t7-msg') || (picks ? 'กรุณาเลือก' : 'กรุณากรอก') + labelOf(fieldOf(c))) : '';
    var day = c.closest('.t7-date-in') && c.value ? parseTh(c.value) : undefined;                       /* null = 31/02, no such day */
    if (day === null || (c.checkValidity && !c.checkValidity())) return c.getAttribute('data-t7-msg-format') || 'รูปแบบ' + labelOf(fieldOf(c)) + 'ไม่ถูกต้อง';
    if (day && c.t7from && day < c.t7from) return 'กรุณาเลือกตั้งแต่วันที่ ' + fmtTh(c.t7from) + ' เป็นต้นไป';
    return '';
  }
  function mark(c, errEl, msg) {
    if (msg) {
      c.setAttribute('aria-invalid', 'true');
      var d = (c.getAttribute('aria-describedby') || '').split(' ').filter(Boolean);
      if (errEl && d.indexOf(errEl.id) < 0) c.setAttribute('aria-describedby', d.concat(errEl.id).join(' '));
    } else c.removeAttribute('aria-invalid');
  }
  var errN = 0;
  function setErr(f, msg, ctrls) {
    var e = f.querySelector('.t7-field__err');
    if (!e && msg) {
      e = make('p', 't7-field__err');
      e.id = (ctrls[0].id || ctrls[0].name || 't7f' + (++errN)) + '-err';
      f.appendChild(e);
    }
    if (e) { e.textContent = msg; e.hidden = !msg; }
    ctrls.forEach(function (c) { mark(c, e, msg); if (c.t7combo) mark(c.t7combo.input, e, msg); });
    var g = f.querySelector('.t7-choices,.t7-pills');
    if (g) g.classList.toggle('is-invalid', !!msg);
  }
  function validate(form, only) {
    var seen = {}, errs = [];
    each('[required],[pattern],input[type="email"]', function (c) {
      if (c.disabled) return;
      var key = c.type === 'radio' ? 'r:' + c.name : (c.id || c.name);
      if (seen[key]) return; seen[key] = 1;
      var f = fieldOf(c); if (only && f !== fieldOf(only)) return;
      var ctrls = c.type === 'radio' ? [].slice.call(form.querySelectorAll('input[name="' + c.name + '"]')) : [c];
      var m = msgFor(c, form); setErr(f, m, ctrls);
      if (m) errs.push({ el: ctrls[0], msg: m });
    }, form);
    return errs;
  }
  function focusable(el) { return el && el.t7combo ? el.t7combo.input : el; }
  function submitForm(form, e) {
    e.preventDefault();
    if (form.t7sent) return;                                       /* a second press while the next page is on its way */
    form.setAttribute('data-t7-checked', '');
    var errs = validate(form), sum = form.querySelector('[data-t7-summary]');
    if (errs.length) {
      if (sum) {
        sum.innerHTML = icon('alert') + '<div><b>ยังส่งไม่ได้ กรุณาแก้ ' + errs.length + ' ช่อง</b><ul>' +
          errs.map(function (x) { return '<li><a href="#' + esc(x.el.id) + '" data-t7-goto="' + esc(x.el.id) + '">' + esc(x.msg) + '</a></li>'; }).join('') + '</ul></div>';
        sum.hidden = false; sum.setAttribute('tabindex', '-1'); sum.focus();
      } else { var f0 = focusable(errs[0].el); if (f0) f0.focus(); }
      syncProgressFor(form);
      return;
    }
    if (sum) sum.hidden = true;
    var dlg = form.closest('dialog'); if (dlg && dlg.open) dlg.close();
    var ok = form.getAttribute('data-t7-ok'), next = form.getAttribute('data-t7-next');
    if (form.hasAttribute('data-t7-reset')) { form.reset(); form.removeAttribute('data-t7-checked'); }
    if (ok) toast(ok);
    if (next) { form.t7sent = true; setTimeout(function () { window.location.href = next; }, ok ? 1100 : 0); }
  }

  /* ---------- the steps of a long form ---------- */
  function syncProgress(nav) {
    var form = byId(nav.getAttribute('data-t7-progress'));
    each('a[href^="#"]', function (a) {
      var sec = byId(a.getAttribute('href').slice(1)); if (!sec) return;
      var done = true, seen = {};
      each('[required]', function (c) {
        if (c.disabled || !done) return;
        var key = c.type === 'radio' ? 'r:' + c.name : (c.id || c.name);
        if (seen[key]) return; seen[key] = 1;
        if (msgFor(c, form || sec)) done = false;
      }, sec);
      a.classList.toggle('is-done', done);
      var s = a.querySelector('[data-todo]');
      if (s) s.textContent = done ? 'ครบแล้ว' : s.getAttribute('data-todo');
    }, nav);
  }
  function syncProgressFor(form) {
    if (form && form.id) each('[data-t7-progress="' + form.id + '"]', syncProgress);
  }
  function watchSections(nav) {
    if (!window.IntersectionObserver) return;
    var links = [].slice.call(nav.querySelectorAll('a[href^="#"]')), vis = {};
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { vis[en.target.id] = en.isIntersecting ? en.intersectionRect.height : 0; });
      var best = null, bestH = 0;
      links.forEach(function (a) { var id = a.getAttribute('href').slice(1); if ((vis[id] || 0) > bestH) { bestH = vis[id]; best = a; } });
      links.forEach(function (a) { if (a === best) a.setAttribute('aria-current', 'step'); else a.removeAttribute('aria-current'); });
    }, { rootMargin: '-90px 0px -30% 0px', threshold: [0, .1, .2, .3, .4, .5, .6, .7, .8, .9, 1] });
    links.forEach(function (a) { var s = byId(a.getAttribute('href').slice(1)); if (s) io.observe(s); });
  }

  /* ---------- counters, pictures, autosave ---------- */
  function count(c) {
    var o = fieldOf(c).querySelector('.t7-field__count'); if (!o) return;
    o.textContent = c.value.length + '/' + (c.maxLength > 0 ? c.maxLength : '–');
  }
  /* The chosen pictures are kept in inp.t7files, because a file input forgets the earlier choice each
     time; they are written back to inp.files, so the form sends exactly the pictures shown. */
  function addFiles(inp) {
    var max = +inp.getAttribute('data-t7-files') || 99, mb = +inp.getAttribute('data-t7-mb') || 0, kept = inp.t7files || [], no = [], full = false;
    [].forEach.call(inp.files || [], function (f) {
      if (kept.some(function (k) { return k.name === f.name && k.size === f.size && k.lastModified === f.lastModified; })) return;
      if (f.type && f.type.indexOf('image/') !== 0) { no.push(f.name + ' ไม่ใช่ไฟล์รูป'); return; }
      if (mb && f.size > mb * 1048576) { no.push(f.name + ' ใหญ่เกิน ' + mb + ' MB'); return; }
      if (kept.length >= max) { full = true; return; }
      kept.push(f);
    });
    if (full) no.push('แนบได้ไม่เกิน ' + max + ' รูป');
    inp.t7files = kept; writeFiles(inp); setErr(fieldOf(inp), no.join(', '), [inp]);
  }
  function writeFiles(inp) {
    try { var dt = new DataTransfer(); (inp.t7files || []).forEach(function (f) { dt.items.add(f); }); inp.files = dt.files; } catch (e) { /* older browser: the last choice is sent */ }
    var out = fieldOf(inp).querySelector('.t7-thumbs'); if (!out) return;
    each('img', function (i) { URL.revokeObjectURL(i.src); }, out);
    out.textContent = '';
    (inp.t7files || []).forEach(function (f, i) {
      var li = make('li', 't7-thumb'), pic = make('img'), gone = make('button', 't7-thumb__x');
      pic.alt = ''; pic.src = URL.createObjectURL(f);
      pic.addEventListener('error', function () { var n = make('span', 't7-thumb__none'); n.innerHTML = icon('image'); pic.replaceWith(n); });   /* HEIC: most browsers cannot draw it */
      gone.type = 'button'; gone.innerHTML = icon('x'); gone.setAttribute('aria-label', 'เอารูป ' + f.name + ' ออก'); gone.title = 'เอารูปออก';
      gone.addEventListener('click', function () { inp.t7files.splice(i, 1); writeFiles(inp); setErr(fieldOf(inp), '', [inp]); (out.querySelector('.t7-thumb__x') || inp).focus(); });
      li.appendChild(pic); li.appendChild(make('span', 't7-thumb__name', f.name)); li.appendChild(gone); li.title = f.name;
      out.appendChild(li);
    });
  }
  function autosave(form) {
    var st = byId(form.getAttribute('data-t7-autosave')); if (!st) return;
    st.textContent = 'กำลังบันทึก…';
    clearTimeout(form.t7save);
    form.t7save = setTimeout(function () {
      var d = new Date();
      st.textContent = 'บันทึกฉบับร่างแล้ว ' + pad(d.getHours()) + ':' + pad(d.getMinutes()) + ' น.';
    }, 800);
  }

  /* ---------- Thai (Buddhist-era) calendar ---------- */
  var TH_M = ['มกราคม', 'กุมภาพันธ์', 'มีนาคม', 'เมษายน', 'พฤษภาคม', 'มิถุนายน', 'กรกฎาคม', 'สิงหาคม', 'กันยายน', 'ตุลาคม', 'พฤศจิกายน', 'ธันวาคม'];
  var TH_D = ['อา.', 'จ.', 'อ.', 'พ.', 'พฤ.', 'ศ.', 'ส.'];
  function fmtTh(d) { return pad(d.getDate()) + '/' + pad(d.getMonth() + 1) + '/' + (d.getFullYear() + 543); }
  function parseTh(s) {
    var m = /^(\d{1,2})\/(\d{1,2})\/(\d{4})$/.exec((s || '').trim()); if (!m) return null;
    var y = +m[3]; if (y > 2400) y -= 543;
    var d = new Date(y, +m[2] - 1, +m[1]); return d.getMonth() === +m[2] - 1 ? d : null;
  }
  function same(a, b) { return !!(a && b) && a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate(); }
  function daysIn(d) { return new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate(); }
  function datePicker(box) {
    var input = box.querySelector('input'), btn = box.querySelector('.t7-date-in__btn');
    if (!input || !btn || box.t7cal) return;
    var iso = box.getAttribute('data-t7-date'), today = iso ? new Date(iso + 'T00:00:00') : new Date();
    if (isNaN(today)) today = new Date();
    today.setHours(0, 0, 0, 0);
    var since = box.getAttribute('data-t7-from'), from = since === 'today' ? today : since ? new Date(since + 'T00:00:00') : null;
    if (from && isNaN(from)) from = null;
    input.t7from = from;
    var cal = make('div', 't7-cal'), view, focus;
    cal.hidden = true;
    cal.setAttribute('role', 'dialog'); cal.setAttribute('aria-label', 'ปฏิทินเลือกวันที่');
    /* A sheet is a size container, and in older browsers that also makes it the frame of anything
       "fixed" inside it. So the calendar lives in <body> (or in its dialog) and is pinned beside the field. */
    (box.closest('dialog') || document.body).appendChild(cal); box.t7cal = cal;
    btn.setAttribute('aria-haspopup', 'dialog'); btn.setAttribute('aria-expanded', 'false');
    function render() {
      var y = view.getFullYear(), m = view.getMonth(), sel = parseTh(input.value);
      var start = new Date(y, m, 1 - new Date(y, m, 1).getDay());
      var h = '<div class="t7-cal__head"><button type="button" class="t7-round" data-nav="-1" aria-label="เดือนก่อนหน้า">' + icon('chev-l') + '</button>' +
        '<b class="t7-cal__title" aria-live="polite">' + TH_M[m] + ' ' + (y + 543) + '</b>' +
        '<button type="button" class="t7-round" data-nav="1" aria-label="เดือนถัดไป">' + icon('chev-r') + '</button></div><div class="t7-cal__grid">';
      TH_D.forEach(function (d) { h += '<span class="t7-cal__dow" aria-hidden="true">' + d + '</span>'; });
      for (var i = 0; i < 42; i++) {
        var d = new Date(start.getFullYear(), start.getMonth(), start.getDate() + i);
        h += '<button type="button" class="t7-cal__day' + (d.getMonth() !== m ? ' is-other' : '') + (same(d, today) ? ' is-today' : '') +
          '" data-day="' + d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate() + '" aria-label="' + d.getDate() + ' ' + TH_M[d.getMonth()] + ' ' + (d.getFullYear() + 543) +
          '" aria-pressed="' + same(d, sel) + (from && d < from ? '" aria-disabled="true' : '') + '" tabindex="' + (same(d, focus) ? 0 : -1) + '">' + d.getDate() + '</button>';
      }
      cal.innerHTML = h + '</div><div class="t7-cal__foot">' + (from && today < from ? '<span></span>' : '<button type="button" data-today>วันนี้</button>') + '<button type="button" data-clear>ล้างวันที่</button></div>';
    }
    function focusDay() { var b = cal.querySelector('.t7-cal__day[tabindex="0"]'); if (b) b.focus(); }
    /* Opens under the field, else above it; if neither has room, the dialog (or page) scrolls just
       enough, and at the end of the page it opens beside the field, so that the field stays in view.
       Left edges line up, or right edges when it would pass the right side. */
    function place() {
      if (cal.hidden) return;
      var r = box.getBoundingClientRect(), vw = root.clientWidth, vh = window.innerHeight, m = 12, gap = 8;
      var dlg = box.closest('dialog'), bar = !dlg && document.querySelector('.t7-top');
      var lim = bar ? Math.max(m, bar.getBoundingClientRect().bottom + gap) : m;
      if (r.bottom < lim || r.top > vh) { close(false); return; }
      var w = cal.offsetWidth, h = cal.offsetHeight, edge = vw - m;
      var left = r.left + w <= edge ? r.left : r.right - w, top = r.bottom + gap;
      if (top + h > vh - m) {
        if (r.top - gap - h >= lim) top = r.top - gap - h;
        else {
          var sc = dlg ? dlg.querySelector('.t7-dialog__in') || dlg : document.scrollingElement, was = sc.scrollTop;
          sc.scrollTop = was + (top + h - (vh - m));
          if (sc.scrollTop !== was) { r = box.getBoundingClientRect(); top = r.bottom + gap; }
          if (top + h > vh - m) {
            top = Math.max(lim, vh - m - h);
            if (r.right + gap + w <= edge) left = r.right + gap; else if (r.left - gap - w >= m) left = r.left - gap - w;
          }
        }
      }
      cal.style.left = Math.round(Math.max(m, Math.min(left, vw - m - w))) + 'px';
      cal.style.top = Math.round(top) + 'px';
    }
    function open() {
      focus = parseTh(input.value) || today; view = new Date(focus.getFullYear(), focus.getMonth(), 1);
      render(); cal.hidden = false; place(); btn.setAttribute('aria-expanded', 'true'); focusDay();
      window.addEventListener('scroll', place, true); window.addEventListener('resize', place);
    }
    function close(back) {
      if (cal.hidden) return; cal.hidden = true; btn.setAttribute('aria-expanded', 'false');
      window.removeEventListener('scroll', place, true); window.removeEventListener('resize', place);
      if (back) btn.focus();
    }
    function moveTo(d) { focus = d; view = new Date(d.getFullYear(), d.getMonth(), 1); render(); focusDay(); }
    function set(v) { input.value = v; close(false); input.focus(); fire(input, 'input'); fire(input, 'change'); }
    btn.addEventListener('click', function () { if (cal.hidden) open(); else close(true); });
    input.addEventListener('keydown', function (e) { if (e.altKey && e.key === 'ArrowDown') { e.preventDefault(); open(); } });
    cal.addEventListener('click', function (e) {
      var t = e.target.closest('button'); if (!t) return;
      e.stopPropagation();
      if (t.getAttribute('aria-disabled') === 'true') return;
      if (t.hasAttribute('data-nav')) {
        var n = +t.getAttribute('data-nav'); view = new Date(view.getFullYear(), view.getMonth() + n, 1);
        focus = new Date(view.getFullYear(), view.getMonth(), Math.min(focus.getDate(), daysIn(view)));
        render(); cal.querySelector('[data-nav="' + n + '"]').focus(); return;
      }
      if (t.hasAttribute('data-today')) { set(fmtTh(today)); return; }
      if (t.hasAttribute('data-clear')) { set(''); return; }
      var p = (t.getAttribute('data-day') || '').split('-');
      if (p.length === 3) set(fmtTh(new Date(+p[0], +p[1] - 1, +p[2])));
    });
    cal.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); close(true); return; }
      if (e.key === 'Tab') {                                       /* the calendar sits at the end of the page: Tab goes round inside it, Esc leaves */
        var stops = [].slice.call(cal.querySelectorAll('button:not([tabindex="-1"])')), at = stops.indexOf(document.activeElement);
        e.preventDefault(); stops[(at + (e.shiftKey ? -1 : 1) + stops.length) % stops.length].focus(); return;
      }
      if (!e.target.classList.contains('t7-cal__day')) return;
      var k = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 }[e.key];
      if (k) { e.preventDefault(); moveTo(new Date(focus.getFullYear(), focus.getMonth(), focus.getDate() + k)); return; }
      if (e.key === 'PageUp' || e.key === 'PageDown') {
        e.preventDefault();
        var nd = new Date(focus.getFullYear(), focus.getMonth() + (e.key === 'PageUp' ? -1 : 1), 1);
        nd.setDate(Math.min(focus.getDate(), daysIn(nd))); moveTo(nd);
      }
    });
    document.addEventListener('click', function (e) { if (!cal.hidden && !inside(e, box) && !inside(e, cal)) close(false); });
  }

  /* ---------- select with a search box ---------- */
  function hit(text, q) {
    var i = q ? text.toLowerCase().indexOf(q) : -1;
    return i < 0 ? esc(text) : esc(text.slice(0, i)) + '<mark>' + esc(text.slice(i, i + q.length)) + '</mark>' + esc(text.slice(i + q.length));
  }
  var comboN = 0;
  function combo(sel) {
    if (sel.t7combo || sel.tagName !== 'SELECT') return;
    var id = sel.id || (sel.id = 't7-combo-' + (++comboN));
    var first = sel.options[0], blank = first && first.value === '' ? first.text : '';
    var wrap = make('div', 't7-combo');
    var inp = make('input', 't7-input t7-combo__input');
    inp.type = 'text'; inp.id = id + '-input'; inp.autocomplete = 'off';
    inp.setAttribute('role', 'combobox'); inp.setAttribute('aria-autocomplete', 'list');
    inp.setAttribute('aria-expanded', 'false'); inp.setAttribute('aria-controls', id + '-list');
    inp.placeholder = blank || 'พิมพ์เพื่อค้นหา';
    if (sel.disabled) inp.disabled = true;
    if (sel.required) inp.setAttribute('aria-required', 'true');
    if (sel.getAttribute('aria-describedby')) inp.setAttribute('aria-describedby', sel.getAttribute('aria-describedby'));
    var btn = make('button', 't7-combo__btn');
    btn.type = 'button'; btn.tabIndex = -1; btn.setAttribute('aria-label', 'แสดงตัวเลือกทั้งหมด'); btn.innerHTML = icon('chev-d');
    if (sel.disabled) btn.disabled = true;
    var list = make('ul', 't7-combo__list');
    list.id = id + '-list'; list.setAttribute('role', 'listbox'); list.hidden = true;
    var lab = document.querySelector('label[for="' + id + '"]');
    if (lab) { lab.htmlFor = inp.id; if (!lab.id) lab.id = id + '-label'; list.setAttribute('aria-labelledby', lab.id); }
    else if (sel.getAttribute('aria-label')) { inp.setAttribute('aria-label', sel.getAttribute('aria-label')); list.setAttribute('aria-label', sel.getAttribute('aria-label')); }
    sel.parentNode.insertBefore(wrap, sel);
    wrap.appendChild(sel); wrap.appendChild(inp); wrap.appendChild(btn); wrap.appendChild(list);
    sel.classList.add('t7-combo__native'); sel.tabIndex = -1; sel.setAttribute('aria-hidden', 'true');

    var items = [], shown = [], active = -1;
    function build() {
      items = [];
      [].forEach.call(sel.children, function (ch) {
        if (ch.tagName === 'OPTGROUP') [].forEach.call(ch.children, function (o) { items.push({ o: o, g: ch.label }); });
        else if (ch.value !== '' || !sel.required) items.push({ o: ch, g: '' });
      });
    }
    function sync() { var o = sel.options[sel.selectedIndex]; inp.value = o && o.value !== '' ? o.text : ''; }
    function setActive(i) {
      var old = list.querySelector('.is-active'); if (old) old.classList.remove('is-active');
      active = i; if (i < 0) { inp.removeAttribute('aria-activedescendant'); return; }
      var li = byId(id + '-o' + i); if (!li) return;
      li.classList.add('is-active'); inp.setAttribute('aria-activedescendant', li.id);
      if (list.hidden) return;
      var top = li.offsetTop, end = top + li.offsetHeight;                     /* scroll the list only, never the page */
      if (top < list.scrollTop) list.scrollTop = Math.max(0, top - 34); else if (end > list.scrollTop + list.clientHeight) list.scrollTop = end - list.clientHeight + 6;
    }
    function render(q) {
      q = plain(q || '');
      shown = items.filter(function (it) { return !q || plain(it.o.text + ' ' + it.g).indexOf(q) > -1; });
      var h = '', g = null, cur = -1;
      shown.forEach(function (it, i) {
        if (it.g && it.g !== g) { g = it.g; h += '<li class="t7-combo__group" role="presentation">' + esc(g) + '</li>'; }
        var on = it.o.selected && (it.o.value !== '' || !sel.required);
        if (on) cur = i;
        h += '<li class="t7-combo__opt" role="option" id="' + id + '-o' + i + '" data-i="' + i + '" aria-selected="' + on + '"><span>' + hit(it.o.text, q) + '</span></li>';
      });
      list.innerHTML = h || '<li class="t7-combo__none" role="presentation">ไม่พบ “' + esc(q) + '”</li>';
      return shown.length ? (q ? 0 : Math.max(cur, 0)) : -1;
    }
    /* Each sheet is painted as one piece, so the sheet of an open list is lifted above the next one.
       The list opens upwards when there is more room above the field than under it. */
    function place() {
      var r = wrap.getBoundingClientRect(), dlg = wrap.closest('dialog'), act = !dlg && document.querySelector('.t7-actbar'), top = document.querySelector('.t7-top');
      var under = Math.min(window.innerHeight, act ? act.getBoundingClientRect().top : Infinity) - r.bottom - 14, over = r.top - (dlg || !top ? 0 : top.getBoundingClientRect().bottom) - 14;
      var up = under < Math.min(300, list.scrollHeight) && over > under;
      wrap.classList.toggle('is-up', up);
      list.style.maxHeight = Math.max(150, Math.min(300, up ? over : under)) + 'px';
    }
    function lift(on) { var s = wrap.closest('.t7-sheet'); if (s) s.classList.toggle('is-raised', on); }
    function open(q) { var a = render(q); list.hidden = false; wrap.classList.add('is-open'); lift(true); place(); inp.setAttribute('aria-expanded', 'true'); setActive(a); }
    function close() { if (list.hidden) return; list.hidden = true; wrap.classList.remove('is-open', 'is-up'); lift(false); inp.setAttribute('aria-expanded', 'false'); setActive(-1); }
    function choose(i) {
      var it = shown[i]; if (!it) return;
      var changed = !it.o.selected || sel.value !== it.o.value;
      it.o.selected = true; sync(); close();
      if (changed) fire(sel, 'change');
    }
    function commit() {
      var t = plain(inp.value);
      if (!t) { if (sel.value !== '') { sel.value = ''; fire(sel, 'change'); } sync(); return; }
      var m = items.filter(function (it) { return plain(it.o.text) === t; })[0];
      if (m && !m.o.selected) { m.o.selected = true; fire(sel, 'change'); }
      sync();
    }
    inp.addEventListener('input', function () { open(inp.value); });
    inp.addEventListener('click', function () { if (list.hidden) { open(''); inp.select(); } });
    inp.addEventListener('keydown', function (e) {
      var n = shown.length;
      if (e.key === 'ArrowDown') { e.preventDefault(); if (list.hidden) open(''); else if (n) setActive(Math.min(active + 1, n - 1)); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); if (!list.hidden && n) setActive(Math.max(active - 1, 0)); }
      else if (e.key === 'Enter') { if (!list.hidden && active > -1) { e.preventDefault(); choose(active); } }
      else if (e.key === 'Escape') { if (!list.hidden) { e.preventDefault(); e.stopPropagation(); close(); sync(); } }
      else if (e.key === 'Tab') { if (!list.hidden) close(); }
    });
    inp.addEventListener('blur', function () { setTimeout(function () { if (document.activeElement !== inp) { close(); commit(); } }, 120); });
    btn.addEventListener('click', function () { if (list.hidden) open(''); else close(); inp.focus(); });
    list.addEventListener('mousedown', function (e) { e.preventDefault(); });
    list.addEventListener('click', function (e) { var li = e.target.closest('[data-i]'); if (li) { choose(+li.getAttribute('data-i')); inp.focus(); } });
    sel.addEventListener('change', sync);                          /* value set by a script or a form reset */
    build(); sync();
    sel.t7combo = { input: inp, sync: sync, rebuild: function () { build(); sync(); } };
  }
  function syncCombos(ctx) { each('select.t7-combo__native', function (s) { if (s.t7combo) s.t7combo.sync(); }, ctx); }

  /* ---------- a photo opened large ---------- */
  var viewer, zoomed = [], zoomAt = 0;
  function zoomGo(i) {
    zoomAt = (i + zoomed.length) % zoomed.length;
    var a = zoomed[zoomAt], small = (a.closest('figure') || a).querySelector('img'), big = viewer.querySelector('img');
    big.src = a.href; big.alt = small ? small.alt : '';
    viewer.querySelector('p').textContent = a.textContent;
  }
  function zoom(a) {
    zoomed = [].slice.call(document.querySelectorAll('[data-t7-zoom="' + a.getAttribute('data-t7-zoom') + '"]'));
    if (!viewer) {
      viewer = make('dialog', 't7-dialog t7-viewer t7-sky'); viewer.setAttribute('aria-label', 'รูปขยาย');
      viewer.innerHTML = '<div class="t7-dialog__in"><img alt=""><div class="t7-viewer__foot"><p aria-live="polite"></p>' +
        '<button type="button" class="t7-round" data-go="-1" aria-label="รูปก่อนหน้า" title="รูปก่อนหน้า">' + icon('chev-l') + '</button>' +
        '<button type="button" class="t7-round" data-go="1" aria-label="รูปถัดไป" title="รูปถัดไป">' + icon('chev-r') + '</button>' +
        '<button type="button" class="t7-round" data-t7-close aria-label="ปิด" title="ปิด">' + icon('x') + '</button></div></div>';
      viewer.addEventListener('click', function (e) {
        var b = e.target.closest('[data-go]');
        if (b) zoomGo(zoomAt + +b.getAttribute('data-go')); else if (e.target === viewer) viewer.close();
      });
      viewer.addEventListener('keydown', function (e) { var d = { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (d && zoomed.length > 1) { e.preventDefault(); zoomGo(zoomAt + d); } });
      document.body.appendChild(viewer);
    }
    each('[data-go]', function (b) { b.hidden = zoomed.length < 2; }, viewer);
    zoomGo(zoomed.indexOf(a)); viewer.showModal();
  }

  /* ---------- A4 paper: shrink to fit narrow screens ---------- */
  function fit() {
    each('[data-t7-fit]', function (s) {
      s.style.zoom = '';
      var avail = s.parentNode.clientWidth - 24, w = s.offsetWidth;
      if (w > avail && avail > 0) s.style.zoom = (avail / w).toFixed(3);
    });
  }

  /* ---------- one click handler for every hook ---------- */
  var HOOKS = '[data-t7-theme-toggle],[data-t7-menu],[data-t7-pop],[data-t7-show],[data-t7-filter],[data-t7-clear],[data-t7-bulk-clear],' +
    '[data-t7-open],[data-t7-close],[data-t7-reveal],[data-t7-print],[data-t7-goto],[data-t7-zoom],[data-t7-demo]';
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
    if (t.hasAttribute('data-t7-filter')) { pressFilter(t); var g = t.closest('[data-t7-filters]'); if (g) filterList(g.getAttribute('data-t7-filters')); return; }
    if (t.hasAttribute('data-t7-clear')) { clearList(t.getAttribute('data-t7-clear')); return; }
    if (t.hasAttribute('data-t7-bulk-clear')) {
      var bid = t.getAttribute('data-t7-bulk-clear');
      each('[data-t7-check="' + bid + '"]', function (b) { b.checked = false; });
      syncChecks(bid); return;
    }
    if (t.hasAttribute('data-t7-open')) { var d = byId(t.getAttribute('data-t7-open')); if (d && d.showModal) { e.preventDefault(); d.showModal(); } return; }
    if (t.hasAttribute('data-t7-close')) { var dl = t.closest('dialog'); if (dl) { e.preventDefault(); dl.close(); } return; }
    if (t.hasAttribute('data-t7-reveal')) {
      var inp = byId(t.getAttribute('data-t7-reveal')); if (!inp) return;
      var on = inp.type === 'password'; inp.type = on ? 'text' : 'password';
      t.setAttribute('aria-pressed', on ? 'true' : 'false');
      t.setAttribute('aria-label', on ? 'ซ่อนรหัสผ่าน' : 'แสดงรหัสผ่าน'); t.title = on ? 'ซ่อนรหัสผ่าน' : 'แสดงรหัสผ่าน';
      return;
    }
    if (t.hasAttribute('data-t7-print')) { window.print(); return; }
    if (t.hasAttribute('data-t7-zoom')) { if (e.ctrlKey || e.metaKey || e.shiftKey) return; e.preventDefault(); zoom(t); return; }
    if (t.hasAttribute('data-t7-goto')) {
      var to = focusable(byId(t.getAttribute('data-t7-goto')));
      if (to) { e.preventDefault(); to.focus({ preventScroll: true }); (to.closest('.t7-field') || to).scrollIntoView({ block: 'center' }); }
      return;
    }
    if (t.hasAttribute('data-t7-demo')) { e.preventDefault(); toast(t.getAttribute('data-t7-demo') || 'ตัวอย่างเท่านั้น'); }
  });
  function afterEdit(t, isChange) {
    var f = t.form || t.closest('form'); if (!f) return;
    if (f.hasAttribute('data-t7-validate') && f.hasAttribute('data-t7-checked')) validate(f, t);
    if (f.hasAttribute('data-t7-autosave') && !(isChange && t.hasAttribute('data-t7-counter'))) autosave(f);
    syncProgressFor(f);
  }
  document.addEventListener('input', function (e) {
    var t = e.target; if (!t.hasAttribute || t.classList.contains('t7-combo__input')) return;
    if (t.hasAttribute('data-t7-search')) { filterList(t.getAttribute('data-t7-search')); keepSearch(t); }
    if (t.hasAttribute('data-t7-counter')) count(t);
    afterEdit(t, false);
  });
  document.addEventListener('change', function (e) {
    var t = e.target; if (!t.hasAttribute || t.classList.contains('t7-combo__input')) return;
    if (t.hasAttribute('data-t7-match')) filterList(t.getAttribute('data-t7-match'));
    if (t.hasAttribute('data-t7-check-all')) {
      var id = t.getAttribute('data-t7-check-all');
      each('[data-t7-check="' + id + '"]', function (b) { if (!b.closest('[hidden]')) b.checked = t.checked; });
      syncChecks(id);
    }
    if (t.hasAttribute('data-t7-check')) syncChecks(t.getAttribute('data-t7-check'));
    if (t.hasAttribute('data-t7-files')) addFiles(t);
    afterEdit(t, true);
  });
  document.addEventListener('reset', function (e) {
    var f = e.target;
    setTimeout(function () {
      syncCombos(f); each('[data-t7-counter]', count, f); syncProgressFor(f);
      each('[data-t7-files]', function (i) { i.t7files = []; writeFiles(i); }, f);
    }, 0);
  });
  document.addEventListener('submit', function (e) { if (e.target.hasAttribute('data-t7-validate')) submitForm(e.target, e); });
  function dragOn(on) { return function (e) { var u = e.target.closest && e.target.closest('.t7-upload'); if (u) u.classList.toggle('is-drag', on); }; }
  ['dragenter', 'dragover'].forEach(function (n) { document.addEventListener(n, dragOn(true)); });
  ['dragleave', 'drop'].forEach(function (n) { document.addEventListener(n, dragOn(false)); });
  document.addEventListener('keydown', function (e) {
    if ((e.ctrlKey || e.metaKey) && !e.altKey && (e.key === 'k' || e.key === 'K')) {
      var q = document.querySelector('[data-t7-search]');
      if (q && q.offsetParent) { e.preventDefault(); q.focus(); if (q.select) q.select(); }
      return;
    }
    if (e.key !== 'Escape') return;
    if (tipFor) { hideTip(); return; }
    if (document.querySelector('[data-t7-pop][aria-expanded="true"]')) { closePops(null, true); return; }
    if (menuOpen()) { setMenu(false); var m = document.querySelector('[data-t7-menu]'); if (m) m.focus(); }
  });

  /* ---------- on load ---------- */
  /* With the styled option list (appearance: base-select) a select that is not set to full width takes
     the width of the chosen option, so a filter bar would jump on every change. Give such a select the
     width of its longest option once, as a classic select has. */
  function fitSelect(sel) {
    if (sel.t7fit || !sel.offsetWidth || getComputedStyle(sel).appearance !== 'base-select') return;
    var keep = sel.selectedIndex, min = Infinity, max = 0;
    for (var i = 0; i < sel.options.length; i++) {
      sel.selectedIndex = i; var w = sel.getBoundingClientRect().width; min = Math.min(min, w); max = Math.max(max, w);
    }
    sel.selectedIndex = keep; sel.t7fit = true;
    if (max - min > 1) sel.style.width = Math.ceil(max) + 'px';
  }
  function toHash() {
    var h = byId(decodeURIComponent(window.location.hash.slice(1)));
    if (h && /^(INPUT|SELECT|TEXTAREA)$/.test(h.tagName)) focusable(h).focus();
  }
  function init() {
    sprite(); syncTheme();
    (document.fonts ? document.fonts.ready : Promise.resolve()).then(function () {   /* measure in the real font */
      each('select.t7-select:not([data-t7-combo])', function (s) { fitSelect(s); s.addEventListener('focus', function () { fitSelect(s); }); });
    });
    each('[data-t7-date]', datePicker);
    each('select[data-t7-combo]', combo);
    each('[data-t7-counter]', count);
    var ask = window.URLSearchParams ? new URLSearchParams(window.location.search) : null;
    if (ask && ask.get('q')) each('input[data-t7-search][name="q"]', function (i) { i.value = ask.get('q'); });
    if (ask) each('[data-t7-filters][data-t7-param]', function (g) {
      var key = ask.get(g.getAttribute('data-t7-param'));
      if (key) each('[data-t7-filter]', function (b) { if (b.getAttribute('data-t7-filter') === key) pressFilter(b, true); }, g);
    });
    var lists = {};
    each('[data-t7-filters],[data-t7-search],[data-t7-match]', function (g) { lists[g.getAttribute('data-t7-filters') || g.getAttribute('data-t7-search') || g.getAttribute('data-t7-match')] = 1; });
    each('[data-t7-check]', function (b) { lists[b.getAttribute('data-t7-check')] = 1; });
    Object.keys(lists).forEach(function (id) { filterList(id); syncChecks(id); });
    each('[data-t7-progress]', function (n) { syncProgress(n); watchSections(n); });
    each('.t7-dialog', function (d) { d.addEventListener('click', function (e) { if (e.target === d) d.close(); }); });
    fit(); window.addEventListener('resize', fit);
    toHash(); window.addEventListener('hashchange', toHash);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();

  window.T7 = {
    theme: { get: theme, set: setTheme }, toast: toast, show: show, icons: Object.keys(ICONS),
    filter: filterList, checks: syncChecks, validate: validate,
    progress: function (formId) { syncProgressFor(byId(formId)); },
    date: { format: fmtTh, parse: parseTh }, combo: { init: combo, sync: syncCombos }
  };
})(window, document);
