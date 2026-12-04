/* =============================================================================
   Template 6 : t6-ui.js  (t6-ui v1.0)  -> window.T6
   Load in <head> WITHOUT defer: the saved theme is applied before first paint.
   -----------------------------------------------------------------------------
   Hooks (no page JS needed):
   shell
     data-t6-theme-toggle        button: light <-> dark (localStorage 't6-theme')
     data-t6-menu                button: opens/closes the top menu (#t6-nav) on narrow screens
     data-t6-pop="id"            button: opens/closes pop-over #id (.t6-pop); outside click / Esc closes
   lists
     data-t6-filters="listId"    group of buttons, each data-t6-filter="key" ("all" = no limit);
                                 several groups may point at one list (they combine with AND)
     data-t6-search="listId"     input: text search inside the rows of #listId
     data-t6-match="listId"      select: keeps rows whose data-t6-kind holds the selected value
     data-t6-clear="listId"      button: resets filter buttons, search and selects of that list
       rows = elements with data-t6-kind="token token …" inside #listId
       [data-t6-filter-count="listId"] shows the number of visible rows
       [data-t6-empty="listId"] is shown when nothing matches
     data-t6-check="listId"      row checkbox; data-t6-check-all="listId" = header checkbox
       [data-t6-bulk="listId"]   bar shown while rows are ticked ([data-t6-bulk-count] inside)
       data-t6-bulk-clear="listId" unticks every row
   forms
     data-t6-validate            <form novalidate>: checks [required], [pattern], type=email
       data-t6-ok="msg"  toast on success   data-t6-next="url"  go there on success
       data-t6-reset     clear the form after success
       [data-t6-summary] (inside the form) lists the errors as links
       data-t6-msg / data-t6-msg-format on a control = own error texts
     data-t6-progress="formId"   list of links a[href="#sectionId"]: a link gets .is-done when every
                                 required control in its section is filled, and aria-current while
                                 its section is on screen
     data-t6-counter             input/textarea with maxlength: fills .t6-field__count "n/max"
     data-t6-files               input type=file: lists chosen files in .t6-files of the same field
     data-t6-date="YYYY-MM-DD"   .t6-date box: Thai (Buddhist-era) calendar; value = demo "today"
                                 (leave it empty in a real system = the real today)
     data-t6-combo               on <select>: adds a box to type and search the options
                                 (optgroup = heading; the real select keeps name/value/required)
     data-t6-reveal="inputId"    button: show / hide a password
     data-t6-autosave="statusId" form: shows "กำลังบันทึก…" then "บันทึกฉบับร่างแล้ว HH:MM น."
   other
     data-t6-open="dialogId"     button: opens <dialog class="t6-dialog">; [data-t6-close] closes it
     data-t6-print               button: window.print()
     data-t6-fit                 on .t6-sheet (A4 paper): shrinks it to fit narrow screens
     data-t6-demo="message"      click shows a toast (prototype pages only — remove in a real system)
     Ctrl/Cmd + K                focuses the first [data-t6-search]
   Icons: <svg class="t6-ic" aria-hidden="true"><use href="#t6-i-NAME"></use></svg>
          the sprite is added to <body> at load; T6.icons lists the names.
   API: T6.theme.get() / T6.theme.set('dark'|'light') · T6.toast('ข้อความ') · T6.filter(listId)
        T6.checks(listId) · T6.validate(form) · T6.date.format(d) / T6.date.parse('16/05/2568')
        T6.combo.init(select) / T6.combo.sync() · T6.progress(formId)
============================================================================= */
(function (window, document) {
  'use strict';
  if (window.T6) return;
  var root = document.documentElement, KEY = 't6-theme';
  function each(sel, fn, ctx) { Array.prototype.forEach.call((ctx || document).querySelectorAll(sel), fn); }
  function byId(id) { return id ? document.getElementById(id) : null; }
  function inside(e, el) { var p = e.composedPath ? e.composedPath() : []; return p.indexOf(el) > -1 || el.contains(e.target); }
  function fire(el, type) { el.dispatchEvent(new Event(type, { bubbles: true })); }
  function read(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function store(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* private mode */ } }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function pad(n) { return (n < 10 ? '0' : '') + n; }

  /* ---------- theme (runs now, in <head>) ---------- */
  var saved = read(KEY);
  if (saved === 'dark' || saved === 'light') root.setAttribute('data-theme', saved);
  var mq = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;
  function theme() { var a = root.getAttribute('data-theme'); return a || (mq && mq.matches ? 'dark' : 'light'); }
  function setTheme(v) { root.setAttribute('data-theme', v); store(KEY, v); syncTheme(); }
  function syncTheme() {
    var dark = theme() === 'dark';
    each('[data-t6-theme-toggle]', function (b) {
      b.setAttribute('aria-pressed', dark ? 'true' : 'false');
      b.setAttribute('aria-label', dark ? 'เปลี่ยนเป็นโหมดสว่าง' : 'เปลี่ยนเป็นโหมดมืด');
      b.title = dark ? 'โหมดสว่าง' : 'โหมดมืด';
    });
  }
  if (mq && mq.addEventListener) mq.addEventListener('change', syncTheme);

  /* ---------- icons: one source, injected as a sprite (24 x 24, stroke = currentColor) ---------- */
  var ICONS = {
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2.5 12h2M19.5 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
    moon: '<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/>',
    bell: '<path d="M6 9.5a6 6 0 1 1 12 0c0 5 2 6.5 2 6.5H4s2-1.5 2-6.5"/><path d="M10 19.5a2 2 0 0 0 4 0"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h10"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    x: '<path d="M6 6l12 12M18 6 6 18"/>',
    play: '<path d="M8 5.8v12.4a1 1 0 0 0 1.5.9l9.6-6.2a1 1 0 0 0 0-1.7L9.5 4.9A1 1 0 0 0 8 5.8z"/>',
    'chev-r': '<path d="m9 6 6 6-6 6"/>',
    'chev-l': '<path d="m15 6-6 6 6 6"/>',
    'chev-d': '<path d="m6 9 6 6 6-6"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    'arrow-l': '<path d="M19 12H5M11 6l-6 6 6 6"/>',
    check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
    'check-circle': '<circle cx="12" cy="12" r="9"/><path d="m8.2 12.4 2.6 2.6 5-5.2"/>',
    alert: '<path d="M10.3 4.1 2.6 17.5A2 2 0 0 0 4.3 20.5h15.4a2 2 0 0 0 1.7-3L13.7 4.1a2 2 0 0 0-3.4 0z"/><path d="M12 9.5v4M12 17h.01"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5.5M12 7.5h.01"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.2 2"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 20c1.5-3.5 4.5-5 8-5s6.5 1.5 8 5"/>',
    users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.8-3.3 3.3-5 6.5-5s5.7 1.7 6.5 5"/><path d="M15.5 4.8a3.5 3.5 0 0 1 0 6.4M17.5 14.6c2.1.6 3.4 2.4 4 5.4"/>',
    logout: '<path d="M15 4h3a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-3"/><path d="M10 8l-4 4 4 4M6 12h10"/>',
    settings: '<path d="M4 7h10M18 7h2M4 17h4M12 17h8"/><circle cx="16" cy="7" r="2"/><circle cx="10" cy="17" r="2"/>',
    wrench: '<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.8-3.8a6 6 0 0 1-7.9 7.9l-6.9 6.9a2.1 2.1 0 0 1-3-3l6.9-6.9a6 6 0 0 1 7.9-7.9z"/>',
    grid: '<rect x="4" y="4" width="7" height="7" rx="2"/><rect x="13" y="4" width="7" height="7" rx="2"/><rect x="4" y="13" width="7" height="7" rx="2"/><rect x="13" y="13" width="7" height="7" rx="2"/>',
    home: '<path d="M3.5 11 12 4l8.5 7"/><path d="M5.5 9.5V20h13V9.5M10 20v-5.5h4V20"/>',
    doc: '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h4"/>',
    cal: '<rect x="3.5" y="5" width="17" height="15.5" rx="3"/><path d="M8 3v4M16 3v4M3.5 10h17"/>',
    box: '<path d="M12 3 20 7.5v9L12 21l-8-4.5v-9z"/><path d="M4 7.5 12 12l8-4.5M12 12v9"/>',
    chart: '<path d="M4 20h16"/><rect x="6" y="11" width="3" height="6" rx="1"/><rect x="11" y="7" width="3" height="10" rx="1"/><rect x="16" y="4" width="3" height="13" rx="1"/>',
    book: '<path d="M12 6.5C10 5 7 4.5 3.5 5v13c3.5-.5 6.5 0 8.5 1.5 2-1.5 5-2 8.5-1.5V5C17 4.5 14 5 12 6.5z"/><path d="M12 6.5v13"/>',
    help: '<circle cx="12" cy="12" r="9"/><path d="M9.6 9.4a2.5 2.5 0 1 1 3.6 2.3c-.7.4-1.2.9-1.2 1.7v.6M12 17h.01"/>',
    shield: '<path d="M12 3 19.5 6v5.5c0 4.6-3.2 8.3-7.5 9.5-4.3-1.2-7.5-4.9-7.5-9.5V6z"/><path d="m8.8 12 2.3 2.3 4.2-4.4"/>',
    lock: '<rect x="5" y="10.5" width="14" height="10" rx="2.5"/><path d="M8.5 10.5V7.5a3.5 3.5 0 0 1 7 0v3"/>',
    eye: '<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3"/>',
    'eye-off': '<path d="M3 3l18 18M10.6 5.6A9.5 9.5 0 0 1 12 5.5c6 0 9.5 6.5 9.5 6.5a16 16 0 0 1-3 3.8M6.6 6.7A16 16 0 0 0 2.5 12S6 18.5 12 18.5a9 9 0 0 0 4.9-1.4M9.9 9.9a3 3 0 0 0 4.2 4.2"/>',
    edit: '<path d="M4 20h4L19 9a2.8 2.8 0 0 0-4-4L4 16z"/><path d="m13.5 6.5 4 4"/>',
    trash: '<path d="M4 7h16M9.5 7V4.5h5V7M6 7l1 13h10l1-13M10 11v5.5M14 11v5.5"/>',
    download: '<path d="M12 4v11M7 10.5l5 5 5-5M4.5 20h15"/>',
    upload: '<path d="M12 16V5M7 9.5l5-5 5 5M4.5 20h15"/>',
    image: '<rect x="3.5" y="4.5" width="17" height="15" rx="3"/><circle cx="9" cy="9.5" r="1.6"/><path d="m3.5 17 5-5 4 4 2.5-2.5 5 5"/>',
    clip: '<path d="m20 11.5-8 8a5 5 0 0 1-7-7l8.5-8.5a3.3 3.3 0 0 1 4.7 4.7l-8.5 8.5a1.7 1.7 0 0 1-2.4-2.4L15 7"/>',
    phone: '<path d="M5 4h3.5l2 5-2.4 1.5a11 11 0 0 0 5.4 5.4L15 13.5l5 2V19a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/>',
    message: '<path d="M4.5 5h15a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H9.5l-5 4V6a1 1 0 0 1 1-1z"/>',
    send: '<path d="M21 3 10.5 13.5M21 3l-6.5 18-4-7.5L3 9.5z"/>',
    save: '<path d="M5 4h11l3 3v12a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1z"/><path d="M8.5 4v4.5h6V4M8 20v-6h8v6"/>',
    refresh: '<path d="M20 11a8 8 0 0 0-14.6-4.5L4 8M4 4v4h4M4 13a8 8 0 0 0 14.6 4.5L20 16M20 20v-4h-4"/>',
    pin: '<path d="M12 21s-7-6.2-7-12a7 7 0 1 1 14 0c0 5.8-7 12-7 12z"/><circle cx="12" cy="9" r="2.5"/>',
    snow: '<path d="M12 3v18M4.2 7.5l15.6 9M4.2 16.5l15.6-9"/><path d="M9.5 4.5 12 7l2.5-2.5M9.5 19.5 12 17l2.5 2.5"/>',
    wifi: '<path d="M2.5 9a14 14 0 0 1 19 0M5.5 12.5a9.5 9.5 0 0 1 13 0M8.5 16a5 5 0 0 1 7 0"/><path d="M12 19.5h.01"/>',
    printer: '<path d="M7 9V3.5h10V9"/><rect x="3" y="9" width="18" height="8" rx="2"/><path d="M7 14h10v6.5H7z"/>',
    bulb: '<path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2V16h5v-.1c0-.8.4-1.5 1-2A6 6 0 0 0 12 3z"/>',
    laptop: '<rect x="4" y="5" width="16" height="11" rx="2"/><path d="M2 19.5h20"/>',
    chair: '<path d="M7 11V5.5A2.5 2.5 0 0 1 9.5 3h5A2.5 2.5 0 0 1 17 5.5V11"/><path d="M5 11h14v3.5H5zM7 14.5 6 21M17 14.5l1 6.5M9.5 14.5v3h5v-3"/>',
    spark: '<path d="M12 1.5c.7 5 2.7 8 10.5 10.5C14.7 14.5 12.7 17.5 12 22.5c-.7-5-2.7-8-10.5-10.5C9.3 9.5 11.3 6.5 12 1.5z"/>'
  };
  function sprite() {
    if (byId('t6-sprite') || !document.body) return;
    var s = '<svg xmlns="http://www.w3.org/2000/svg" id="t6-sprite" aria-hidden="true" focusable="false" style="position:absolute;width:0;height:0;overflow:hidden">';
    Object.keys(ICONS).forEach(function (n) { s += '<symbol id="t6-i-' + n + '" viewBox="0 0 24 24">' + ICONS[n] + '</symbol>'; });
    document.body.insertAdjacentHTML('afterbegin', s + '</svg>');
  }

  /* ---------- toast ---------- */
  var toastEl, toastTimer;
  function toast(msg) {
    if (!toastEl) {
      toastEl = document.createElement('div');
      toastEl.className = 't6-toast';
      toastEl.setAttribute('role', 'status');
      toastEl.setAttribute('aria-live', 'polite');
      document.body.appendChild(toastEl);
    }
    toastEl.textContent = msg;
    toastEl.classList.add('is-on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove('is-on'); }, 2600);
  }

  /* ---------- pop-overs + top menu ---------- */
  function closePops(except, back) {
    each('[data-t6-pop][aria-expanded="true"]', function (b) {
      var p = byId(b.getAttribute('data-t6-pop'));
      if (p === except) return;
      if (p) p.hidden = true;
      b.setAttribute('aria-expanded', 'false');
      if (back) b.focus();
    });
  }
  function togglePop(b) {
    var p = byId(b.getAttribute('data-t6-pop')); if (!p) return;
    var open = p.hidden; closePops(p);
    p.hidden = !open; b.setAttribute('aria-expanded', open ? 'true' : 'false');
  }
  function setMenu(open) {
    var nav = byId('t6-nav'); if (!nav) return;
    nav.classList.toggle('is-open', open);
    each('[data-t6-menu]', function (b) {
      b.setAttribute('aria-expanded', open ? 'true' : 'false');
      b.setAttribute('aria-label', open ? 'ปิดเมนู' : 'เปิดเมนู');
    });
  }

  /* ---------- list filters: button groups + search + selects ---------- */
  function filterList(id) {
    var list = byId(id); if (!list) return 0;
    var need = [];
    each('[data-t6-filters="' + id + '"]', function (g) {
      var on = g.querySelector('[data-t6-filter][aria-pressed="true"]');
      var k = on ? on.getAttribute('data-t6-filter') : 'all';
      if (k && k !== 'all') need.push(k);
    });
    each('[data-t6-match="' + id + '"]', function (s) { if (s.value) need.push(s.value); });
    var qEl = document.querySelector('[data-t6-search="' + id + '"]');
    var q = qEl ? qEl.value.trim().toLowerCase() : '';
    var shown = 0;
    each('[data-t6-kind]', function (row) {
      var kinds = ' ' + row.getAttribute('data-t6-kind') + ' ';
      var ok = need.every(function (k) { return kinds.indexOf(' ' + k + ' ') > -1; }) &&
        (!q || row.textContent.replace(/\s+/g, ' ').toLowerCase().indexOf(q) > -1);
      row.hidden = !ok;
      if (ok) shown++;
    }, list);
    each('[data-t6-filter-count="' + id + '"]', function (el) { el.textContent = shown; });
    each('[data-t6-empty="' + id + '"]', function (el) { el.hidden = shown > 0; });
    return shown;
  }
  function pickFilter(btn) {
    var g = btn.closest('[data-t6-filters]'); if (!g) return;
    each('[data-t6-filter]', function (b) { b.setAttribute('aria-pressed', b === btn ? 'true' : 'false'); }, g);
    filterList(g.getAttribute('data-t6-filters'));
  }
  function clearList(id) {
    each('[data-t6-filters="' + id + '"]', function (g) {
      each('[data-t6-filter]', function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-t6-filter') === 'all' ? 'true' : 'false'); }, g);
    });
    each('[data-t6-search="' + id + '"],[data-t6-match="' + id + '"]', function (i) { i.value = ''; if (i.t6combo) i.t6combo.sync(); });
    filterList(id);
  }

  /* ---------- row selection + bulk bar ---------- */
  function syncChecks(id) {
    var boxes = [].slice.call(document.querySelectorAll('[data-t6-check="' + id + '"]'));
    var on = boxes.filter(function (b) { return b.checked; }).length;
    boxes.forEach(function (b) { var row = b.closest('tr,li'); if (row) row.classList.toggle('is-selected', b.checked); });
    each('[data-t6-check-all="' + id + '"]', function (a) { a.checked = on > 0 && on === boxes.length; a.indeterminate = on > 0 && on < boxes.length; });
    each('[data-t6-bulk="' + id + '"]', function (bar) {
      bar.hidden = !on;
      each('[data-t6-bulk-count]', function (c) { c.textContent = on; }, bar);
    });
    return on;
  }

  /* ---------- form validation ---------- */
  function fieldOf(c) { return c.closest('.t6-field') || c.parentNode; }
  function labelOf(f) {
    var l = f.querySelector('.t6-label'); if (!l) return '';
    var c = l.cloneNode(true); each('.t6-req,.t6-opt', function (x) { x.remove(); }, c);
    return c.textContent.trim();
  }
  function isEmpty(c, form) {
    if (c.type === 'radio') return !(form || document).querySelector('input[name="' + c.name + '"]:checked');
    if (c.type === 'checkbox') return !c.checked;
    if (c.type === 'file') return !(c.files && c.files.length);
    return !c.value.trim();
  }
  function msgFor(c, form) {
    var pickType = c.tagName === 'SELECT' || c.type === 'radio' || c.type === 'checkbox';
    if (isEmpty(c, form)) return c.required ? (c.getAttribute('data-t6-msg') || (pickType ? 'กรุณาเลือก' : 'กรุณากรอก') + labelOf(fieldOf(c))) : '';
    if (c.checkValidity && !c.checkValidity()) return c.getAttribute('data-t6-msg-format') || 'รูปแบบ' + labelOf(fieldOf(c)) + 'ไม่ถูกต้อง';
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
    var e = f.querySelector('.t6-field__err');
    if (!e && msg) {
      e = document.createElement('p'); e.className = 't6-field__err';
      e.id = (ctrls[0].id || ctrls[0].name || 't6f' + (++errN)) + '-err';
      f.appendChild(e);
    }
    if (e) { e.textContent = msg; e.hidden = !msg; }
    ctrls.forEach(function (c) { mark(c, e, msg); if (c.t6combo) mark(c.t6combo.input, e, msg); });
    var g = f.querySelector('.t6-choices,.t6-seg');
    if (g) { if (msg) g.setAttribute('aria-invalid', 'true'); else g.removeAttribute('aria-invalid'); }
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
  function focusable(el) { return el && el.t6combo ? el.t6combo.input : el; }
  function submitForm(form, e) {
    e.preventDefault();
    form.setAttribute('data-t6-checked', '');
    var errs = validate(form), sum = form.querySelector('[data-t6-summary]');
    if (errs.length) {
      if (sum) {
        sum.innerHTML = '<svg class="t6-ic" aria-hidden="true"><use href="#t6-i-alert"></use></svg><div><b>กรุณาตรวจสอบ ' + errs.length + ' รายการ</b><ul>' +
          errs.map(function (x) { return '<li><a href="#' + esc(x.el.id) + '" data-t6-goto="' + esc(x.el.id) + '">' + esc(x.msg) + '</a></li>'; }).join('') + '</ul></div>';
        sum.hidden = false; sum.setAttribute('tabindex', '-1'); sum.focus();
      } else { var f0 = focusable(errs[0].el); if (f0) f0.focus(); }
      syncProgressFor(form);
      return;
    }
    if (sum) sum.hidden = true;
    var dlg = form.closest('dialog'); if (dlg && dlg.open) dlg.close();
    var ok = form.getAttribute('data-t6-ok'), next = form.getAttribute('data-t6-next');
    if (form.hasAttribute('data-t6-reset')) {
      form.reset(); form.removeAttribute('data-t6-checked');
      setTimeout(function () { syncCombos(form); each('[data-t6-counter]', count, form); each('.t6-files', function (l) { l.innerHTML = ''; }, form); }, 0);
    }
    if (ok) toast(ok);
    if (next) setTimeout(function () { window.location.href = next; }, ok ? 900 : 0);
  }

  /* ---------- section progress (form side card) ---------- */
  function syncProgress(nav) {
    var form = byId(nav.getAttribute('data-t6-progress'));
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
      var s = a.querySelector('small');
      if (s && s.hasAttribute('data-todo')) s.textContent = done ? 'ครบแล้ว' : s.getAttribute('data-todo');
    }, nav);
  }
  function syncProgressFor(form) {
    if (!form || !form.id) return;
    each('[data-t6-progress="' + form.id + '"]', syncProgress);
  }
  function watchSections(nav) {
    if (!window.IntersectionObserver) return;
    var links = [].slice.call(nav.querySelectorAll('a[href^="#"]'));
    var vis = {};
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { vis[en.target.id] = en.isIntersecting ? en.intersectionRatio : 0; });
      var best = null, bestR = 0;
      links.forEach(function (a) { var id = a.getAttribute('href').slice(1); if ((vis[id] || 0) > bestR) { bestR = vis[id]; best = a; } });
      links.forEach(function (a) { if (a === best) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); });
    }, { rootMargin: '-80px 0px -35% 0px', threshold: [0, 0.25, 0.5, 0.75, 1] });
    links.forEach(function (a) { var s = byId(a.getAttribute('href').slice(1)); if (s) io.observe(s); });
  }

  /* ---------- counters, file lists, autosave ---------- */
  function count(c) {
    var o = fieldOf(c).querySelector('.t6-field__count'); if (!o) return;
    o.textContent = c.value.length + '/' + (c.maxLength > 0 ? c.maxLength : '–');
  }
  function listFiles(inp) {
    var out = fieldOf(inp).querySelector('.t6-files'); if (!out) return;
    out.innerHTML = [].map.call(inp.files || [], function (f) {
      return '<li class="t6-file"><svg class="t6-ic t6-ic--sm" aria-hidden="true"><use href="#t6-i-clip"></use></svg><span>' + esc(f.name) +
        '</span><small>' + Math.max(1, Math.round(f.size / 1024)) + ' KB</small></li>';
    }).join('');
  }
  function autosave(form) {
    var st = byId(form.getAttribute('data-t6-autosave')); if (!st) return;
    st.textContent = 'กำลังบันทึก…';
    clearTimeout(form.t6save);
    form.t6save = setTimeout(function () {
      var d = new Date();
      st.textContent = 'บันทึกฉบับร่างแล้ว ' + pad(d.getHours()) + ':' + pad(d.getMinutes()) + ' น.';
    }, 800);
  }

  /* ---------- Thai (Buddhist-era) date picker ---------- */
  var TH_M = ['มกราคม', 'กุมภาพันธ์', 'มีนาคม', 'เมษายน', 'พฤษภาคม', 'มิถุนายน', 'กรกฎาคม', 'สิงหาคม', 'กันยายน', 'ตุลาคม', 'พฤศจิกายน', 'ธันวาคม'];
  var TH_D = ['อา', 'จ', 'อ', 'พ', 'พฤ', 'ศ', 'ส'];
  function fmtTh(d) { return pad(d.getDate()) + '/' + pad(d.getMonth() + 1) + '/' + (d.getFullYear() + 543); }
  function parseTh(s) {
    var m = /^(\d{1,2})\/(\d{1,2})\/(\d{4})$/.exec((s || '').trim()); if (!m) return null;
    var y = +m[3]; if (y > 2400) y -= 543;
    var d = new Date(y, +m[2] - 1, +m[1]); return d.getMonth() === +m[2] - 1 ? d : null;
  }
  function same(a, b) { return !!(a && b) && a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate(); }
  function daysIn(d) { return new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate(); }
  function datePicker(box) {
    var input = box.querySelector('input'), btn = box.querySelector('.t6-date__btn');
    if (!input || !btn || box.t6cal) return;
    var iso = box.getAttribute('data-t6-date'), today = iso ? new Date(iso + 'T00:00:00') : new Date();
    if (isNaN(today)) today = new Date();
    today.setHours(0, 0, 0, 0);
    var cal = document.createElement('div');
    cal.className = 't6-cal'; cal.hidden = true;
    cal.setAttribute('role', 'dialog'); cal.setAttribute('aria-label', 'ปฏิทินเลือกวันที่');
    box.appendChild(cal); box.t6cal = cal;
    var view, focus;
    btn.setAttribute('aria-haspopup', 'dialog'); btn.setAttribute('aria-expanded', 'false');
    var CHEV = function (d) { return '<svg class="t6-ic t6-ic--sm" aria-hidden="true"><use href="#t6-i-chev-' + d + '"></use></svg>'; };
    function render() {
      var y = view.getFullYear(), m = view.getMonth(), sel = parseTh(input.value);
      var start = new Date(y, m, 1 - new Date(y, m, 1).getDay());
      var h = '<div class="t6-cal__head"><button type="button" class="t6-cal__nav" data-nav="-1" aria-label="เดือนก่อนหน้า">' + CHEV('l') + '</button>' +
        '<span class="t6-cal__title" aria-live="polite">' + TH_M[m] + ' ' + (y + 543) + '</span>' +
        '<button type="button" class="t6-cal__nav" data-nav="1" aria-label="เดือนถัดไป">' + CHEV('r') + '</button></div><div class="t6-cal__grid">';
      TH_D.forEach(function (d) { h += '<span class="t6-cal__dow" aria-hidden="true">' + d + '</span>'; });
      for (var i = 0; i < 42; i++) {
        var d = new Date(start.getFullYear(), start.getMonth(), start.getDate() + i);
        h += '<button type="button" class="t6-cal__day' + (d.getMonth() !== m ? ' is-other' : '') + (same(d, today) ? ' is-today' : '') +
          '" data-day="' + d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate() + '" aria-label="' + d.getDate() + ' ' + TH_M[d.getMonth()] + ' ' + (d.getFullYear() + 543) +
          '" aria-pressed="' + same(d, sel) + '" tabindex="' + (same(d, focus) ? 0 : -1) + '">' + d.getDate() + '</button>';
      }
      cal.innerHTML = h + '</div><div class="t6-cal__foot"><button type="button" data-today>วันนี้</button><button type="button" data-clear>ล้างค่า</button></div>';
    }
    function focusDay() { var b = cal.querySelector('.t6-cal__day[tabindex="0"]'); if (b) b.focus(); }
    function open() {
      focus = parseTh(input.value) || today; view = new Date(focus.getFullYear(), focus.getMonth(), 1);
      render(); cal.hidden = false; btn.setAttribute('aria-expanded', 'true'); focusDay();
    }
    function close(back) { if (cal.hidden) return; cal.hidden = true; btn.setAttribute('aria-expanded', 'false'); if (back) btn.focus(); }
    function moveTo(d) { focus = d; view = new Date(d.getFullYear(), d.getMonth(), 1); render(); focusDay(); }
    function set(v) { input.value = v; close(false); input.focus(); fire(input, 'input'); fire(input, 'change'); }
    btn.addEventListener('click', function () { if (cal.hidden) open(); else close(true); });
    input.addEventListener('keydown', function (e) { if (e.altKey && e.key === 'ArrowDown') { e.preventDefault(); open(); } });
    cal.addEventListener('click', function (e) {
      var t = e.target.closest('button'); if (!t) return;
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
      if (!e.target.classList.contains('t6-cal__day')) return;
      var k = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 }[e.key];
      if (k) { e.preventDefault(); moveTo(new Date(focus.getFullYear(), focus.getMonth(), focus.getDate() + k)); return; }
      if (e.key === 'PageUp' || e.key === 'PageDown') {
        e.preventDefault();
        var nd = new Date(focus.getFullYear(), focus.getMonth() + (e.key === 'PageUp' ? -1 : 1), 1);
        nd.setDate(Math.min(focus.getDate(), daysIn(nd))); moveTo(nd);
      }
    });
    document.addEventListener('click', function (e) { if (!cal.hidden && !inside(e, box)) close(false); });
  }

  /* ---------- searchable select (combobox) ---------- */
  function hit(text, q) {
    var i = q ? text.toLowerCase().indexOf(q) : -1;
    return i < 0 ? esc(text) : esc(text.slice(0, i)) + '<mark>' + esc(text.slice(i, i + q.length)) + '</mark>' + esc(text.slice(i + q.length));
  }
  var comboN = 0;
  function combo(sel) {
    if (sel.t6combo || sel.tagName !== 'SELECT') return;
    var id = sel.id || (sel.id = 't6-combo-' + (++comboN));
    var first = sel.options[0], blank = first && first.value === '' ? first.text : '';
    var wrap = document.createElement('div');
    wrap.className = 't6-combo' + (sel.classList.contains('t6-select--sm') ? ' t6-combo--sm' : '');
    var inp = document.createElement('input');
    inp.type = 'text'; inp.className = 't6-input t6-combo__input'; inp.id = id + '-input'; inp.autocomplete = 'off';
    inp.setAttribute('role', 'combobox'); inp.setAttribute('aria-autocomplete', 'list');
    inp.setAttribute('aria-expanded', 'false'); inp.setAttribute('aria-controls', id + '-list');
    inp.placeholder = blank || 'พิมพ์เพื่อค้นหา…';
    if (sel.disabled) inp.disabled = true;
    if (sel.getAttribute('aria-describedby')) inp.setAttribute('aria-describedby', sel.getAttribute('aria-describedby'));
    var btn = document.createElement('button');
    btn.type = 'button'; btn.className = 't6-combo__btn'; btn.tabIndex = -1; btn.setAttribute('aria-label', 'แสดงตัวเลือกทั้งหมด');
    btn.innerHTML = '<svg class="t6-ic t6-ic--sm" aria-hidden="true"><use href="#t6-i-chev-d"></use></svg>';
    var list = document.createElement('ul');
    list.className = 't6-combo__list'; list.id = id + '-list'; list.setAttribute('role', 'listbox'); list.hidden = true;
    var lab = document.querySelector('label[for="' + id + '"]');
    if (lab) { lab.htmlFor = inp.id; if (!lab.id) lab.id = id + '-label'; list.setAttribute('aria-labelledby', lab.id); }
    else if (sel.getAttribute('aria-label')) inp.setAttribute('aria-label', sel.getAttribute('aria-label'));
    sel.parentNode.insertBefore(wrap, sel);
    wrap.appendChild(sel); wrap.appendChild(inp); wrap.appendChild(btn); wrap.appendChild(list);
    sel.classList.add('t6-combo__native'); sel.tabIndex = -1; sel.setAttribute('aria-hidden', 'true');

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
      if (!list.hidden) li.scrollIntoView({ block: 'nearest' });
    }
    function render(q) {
      q = (q || '').trim().toLowerCase();
      shown = items.filter(function (it) { return !q || (it.o.text + ' ' + it.g).toLowerCase().indexOf(q) > -1; });
      var h = '', g = null, cur = -1;
      shown.forEach(function (it, i) {
        if (it.g && it.g !== g) { g = it.g; h += '<li class="t6-combo__group" role="presentation">' + esc(g) + '</li>'; }
        var on = it.o.selected && (it.o.value !== '' || !sel.required);
        if (on) cur = i;
        h += '<li class="t6-combo__opt" role="option" id="' + id + '-o' + i + '" data-i="' + i + '" aria-selected="' + on + '"><span>' + hit(it.o.text, q) + '</span></li>';
      });
      list.innerHTML = h || '<li class="t6-combo__none" role="presentation">ไม่พบ “' + esc(q) + '”</li>';
      return shown.length ? (q ? 0 : Math.max(cur, 0)) : -1;
    }
    function open(q) { var a = render(q); list.hidden = false; wrap.classList.add('is-open'); inp.setAttribute('aria-expanded', 'true'); setActive(a); }
    function close() { list.hidden = true; wrap.classList.remove('is-open'); inp.setAttribute('aria-expanded', 'false'); setActive(-1); }
    function choose(i) {
      var it = shown[i]; if (!it) return;
      var changed = !it.o.selected || sel.value !== it.o.value;
      it.o.selected = true; sync(); close();
      if (changed) fire(sel, 'change');
    }
    function commit() {
      var t = inp.value.trim().toLowerCase();
      if (!t) { if (sel.value !== '') { sel.value = ''; fire(sel, 'change'); } sync(); return; }
      var m = items.filter(function (it) { return it.o.text.toLowerCase() === t; })[0];
      if (m && !m.o.selected) { m.o.selected = true; fire(sel, 'change'); }
      sync();
    }
    inp.addEventListener('input', function () { open(inp.value); });
    inp.addEventListener('click', function () { if (list.hidden) open(''); });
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
    sel.addEventListener('change', sync); /* value set by script or form reset */
    build(); sync();
    sel.t6combo = { input: inp, sync: sync, rebuild: function () { build(); sync(); } };
  }
  function syncCombos(ctx) { each('select.t6-combo__native', function (s) { if (s.t6combo) s.t6combo.sync(); }, ctx); }

  /* ---------- A4 sheet: shrink to fit narrow screens ---------- */
  function fit() {
    each('[data-t6-fit]', function (s) {
      s.style.zoom = '';
      var avail = s.parentNode.clientWidth - 24, w = s.offsetWidth;
      if (w > avail && avail > 0) s.style.zoom = (avail / w).toFixed(3);
    });
  }

  /* ---------- one click handler for every hook ---------- */
  var HOOKS = '[data-t6-theme-toggle],[data-t6-menu],[data-t6-pop],[data-t6-filter],[data-t6-clear],[data-t6-bulk-clear],' +
    '[data-t6-open],[data-t6-close],[data-t6-reveal],[data-t6-print],[data-t6-goto],[data-t6-demo]';
  document.addEventListener('click', function (e) {
    var t = e.target.closest ? e.target.closest(HOOKS) : null;
    var openPop = document.querySelector('.t6-pop:not([hidden])');
    if (openPop && !inside(e, openPop) && !(t && t.hasAttribute('data-t6-pop'))) closePops();
    var nav = byId('t6-nav');
    if (nav && nav.classList.contains('is-open') && !(t && t.hasAttribute('data-t6-menu')) && (!inside(e, nav) || (t && t.hasAttribute('data-t6-demo')))) setMenu(false);
    if (!t) return;

    if (t.hasAttribute('data-t6-theme-toggle')) { setTheme(theme() === 'dark' ? 'light' : 'dark'); return; }
    if (t.hasAttribute('data-t6-menu')) { setMenu(!(nav && nav.classList.contains('is-open'))); return; }
    if (t.hasAttribute('data-t6-pop')) { togglePop(t); return; }
    if (t.hasAttribute('data-t6-filter')) { pickFilter(t); return; }
    if (t.hasAttribute('data-t6-clear')) { clearList(t.getAttribute('data-t6-clear')); return; }
    if (t.hasAttribute('data-t6-bulk-clear')) {
      var bid = t.getAttribute('data-t6-bulk-clear');
      each('[data-t6-check="' + bid + '"]', function (b) { b.checked = false; });
      syncChecks(bid); return;
    }
    if (t.hasAttribute('data-t6-open')) { var d = byId(t.getAttribute('data-t6-open')); if (d && d.showModal) { e.preventDefault(); d.showModal(); } return; }
    if (t.hasAttribute('data-t6-close')) { var dl = t.closest('dialog'); if (dl) { e.preventDefault(); dl.close(); } return; }
    if (t.hasAttribute('data-t6-reveal')) {
      var inp = byId(t.getAttribute('data-t6-reveal')); if (!inp) return;
      var show = inp.type === 'password'; inp.type = show ? 'text' : 'password';
      t.setAttribute('aria-pressed', show ? 'true' : 'false');
      t.setAttribute('aria-label', show ? 'ซ่อนรหัสผ่าน' : 'แสดงรหัสผ่าน');
      return;
    }
    if (t.hasAttribute('data-t6-print')) { window.print(); return; }
    if (t.hasAttribute('data-t6-goto')) {
      var g = focusable(byId(t.getAttribute('data-t6-goto')));
      if (g) { e.preventDefault(); g.focus(); g.scrollIntoView({ block: 'center' }); }
      return;
    }
    if (t.hasAttribute('data-t6-demo')) { e.preventDefault(); toast(t.getAttribute('data-t6-demo') || 'ตัวอย่างเท่านั้น'); }
  });
  function afterEdit(t, isChange) {
    var f = t.form || t.closest('form'); if (!f) return;
    if (f.hasAttribute('data-t6-validate') && f.hasAttribute('data-t6-checked')) validate(f, t);
    if (f.hasAttribute('data-t6-autosave') && !(isChange && t.hasAttribute('data-t6-counter'))) autosave(f);
    syncProgressFor(f);
  }
  document.addEventListener('input', function (e) {
    var t = e.target; if (!t.hasAttribute) return;
    if (t.hasAttribute('data-t6-search')) filterList(t.getAttribute('data-t6-search'));
    if (t.hasAttribute('data-t6-counter')) count(t);
    afterEdit(t, false);
  });
  document.addEventListener('change', function (e) {
    var t = e.target; if (!t.hasAttribute) return;
    if (t.hasAttribute('data-t6-match')) filterList(t.getAttribute('data-t6-match'));
    if (t.hasAttribute('data-t6-check-all')) {
      var id = t.getAttribute('data-t6-check-all');
      each('[data-t6-check="' + id + '"]', function (b) { if (!b.closest('[hidden]')) b.checked = t.checked; });
      syncChecks(id);
    }
    if (t.hasAttribute('data-t6-check')) syncChecks(t.getAttribute('data-t6-check'));
    if (t.hasAttribute('data-t6-files')) listFiles(t);
    afterEdit(t, true);
  });
  document.addEventListener('reset', function (e) { setTimeout(function () { syncCombos(e.target); syncProgressFor(e.target); }, 0); });
  document.addEventListener('submit', function (e) { if (e.target.hasAttribute('data-t6-validate')) submitForm(e.target, e); });
  ['dragenter', 'dragover'].forEach(function (n) {
    document.addEventListener(n, function (e) { var u = e.target.closest && e.target.closest('.t6-upload'); if (u) u.classList.add('is-drag'); });
  });
  ['dragleave', 'drop'].forEach(function (n) {
    document.addEventListener(n, function (e) { var u = e.target.closest && e.target.closest('.t6-upload'); if (u) u.classList.remove('is-drag'); });
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      if (document.querySelector('[data-t6-pop][aria-expanded="true"]')) { closePops(null, true); return; }
      var nav = byId('t6-nav');
      if (nav && nav.classList.contains('is-open')) { setMenu(false); var m = document.querySelector('[data-t6-menu]'); if (m) m.focus(); }
    }
    if ((e.ctrlKey || e.metaKey) && (e.key === 'k' || e.key === 'K')) {
      var q = document.querySelector('[data-t6-search]');
      if (q && q.offsetParent) { e.preventDefault(); q.focus(); if (q.select) q.select(); }
    }
  });

  /* ---------- on load ---------- */
  function init() {
    sprite(); syncTheme();
    each('[data-t6-date]', datePicker);
    each('select[data-t6-combo]', combo);
    each('[data-t6-counter]', count);
    /* list.html?q=… (e.g. from the error page search box) fills the search field */
    var q0 = window.URLSearchParams ? new URLSearchParams(window.location.search).get('q') : null;
    if (q0) each('input[data-t6-search][name="q"]', function (i) { i.value = q0; });
    each('[data-t6-filters],[data-t6-search],[data-t6-match]', function (g) {
      filterList(g.getAttribute('data-t6-filters') || g.getAttribute('data-t6-search') || g.getAttribute('data-t6-match'));
    });
    var ids = {}; each('[data-t6-check]', function (b) { ids[b.getAttribute('data-t6-check')] = 1; });
    Object.keys(ids).forEach(syncChecks);
    each('[data-t6-progress]', function (n) { syncProgress(n); watchSections(n); });
    each('.t6-dialog', function (d) { d.addEventListener('click', function (e) { if (e.target === d) d.close(); }); });
    var top = document.querySelector('.t6-top');
    if (top) {
      var onScroll = function () { top.classList.toggle('is-stuck', window.scrollY > 4); };
      window.addEventListener('scroll', onScroll, { passive: true });
      onScroll();
    }
    fit(); window.addEventListener('resize', fit);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();

  window.T6 = {
    theme: { get: theme, set: setTheme },
    toast: toast,
    icons: Object.keys(ICONS),
    filter: filterList,
    checks: syncChecks,
    validate: validate,
    progress: function (formId) { each('[data-t6-progress="' + formId + '"]', syncProgress); },
    date: { format: fmtTh, parse: parseTh },
    combo: { init: combo, sync: syncCombos }
  };
})(window, document);
