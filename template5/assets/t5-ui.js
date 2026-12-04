/* =============================================================================
   Template 5 : t5-ui.js  (t5-ui v1.0)  -> window.T5
   Load in <head> WITHOUT defer: the saved theme and sidebar state are applied
   before first paint.
   -----------------------------------------------------------------------------
   Hooks (no page JS needed):
   shell
     data-t5-theme-toggle        button: light <-> dark (localStorage 't5-theme')
     data-t5-menu                button: wide screens = icon-only rail on/off (localStorage 't5-side');
                                 <=1024px = opens the sidebar drawer ([data-t5-scrim] or Esc closes)
     data-t5-sub                 sidebar button: opens/closes the sub-menu named by aria-controls
                                 (the one holding aria-current="page" opens by itself; open ones are
                                 remembered in localStorage 't5-nav'; in rail mode it widens the menu first)
     data-t5-pop="id"            button: opens/closes pop-over #id (.t5-pop: notifications, user menu)
     data-t5-fullscreen          button: full screen on/off
   lists
     data-t5-filters="listId"    group of pills/buttons; each data-t5-filter="key" ("all" = no limit).
                                 Several groups may point at one list (e.g. clause menu + status pills).
     data-t5-search="listId"     input: text search inside the rows of #listId
     data-t5-match="listId"      select: keeps rows whose data-t5-kind holds the selected value
     data-t5-clear="listId"      button: resets pills, search and selects of that list
       rows = elements with data-t5-kind="token token …" inside #listId
       [data-t5-filter-count="listId"] shows the number of visible rows
       [data-t5-empty="listId"] is shown when nothing matches
     data-t5-check="listId"      row checkbox;  data-t5-check-all="listId" = header checkbox
       [data-t5-bulk="listId"]   bar shown while rows are ticked ([data-t5-bulk-count] inside);
                                 with data-t5-bulk-keep it stays visible and its [data-t5-need-check]
                                 buttons are disabled while nothing is ticked
       data-t5-bulk-clear="listId" unticks every row
     data-t5-pick="group"        click marks this item aria-current="true" (others in the group lose it);
                                 its data-t5-fill='{"slot":"text",…}' fills [data-t5-slot="slot"] inside
                                 [data-t5-detail="group"]  (master-detail screens)
   forms
     data-t5-validate            <form novalidate>: checks [required], [pattern], type=email
       data-t5-ok="msg"  toast on success   data-t5-next="url"  go there on success
       data-t5-reset     clear the form after success
       [data-t5-summary] (inside the form) lists the errors as links
       data-t5-msg / data-t5-msg-format on a control = own error texts
     data-t5-counter             input/textarea with maxlength: fills .t5-field__count "n/max"
     data-t5-files               input type=file: lists chosen files in .t5-files of the same field
     data-t5-date="YYYY-MM-DD"   .t5-date box: Thai (Buddhist-era) calendar; value = demo "today" (empty = real today)
     data-t5-combo               on <select>: adds a box to type and search the options
                                 (optgroup = heading; the real select keeps name/value/required)
     data-t5-reveal="inputId"    button: show / hide a password
     data-t5-autosave="statusId" form: shows "กำลังบันทึก…" then "บันทึกฉบับร่างแล้ว HH:MM น." in #statusId
   other
     data-t5-open="dialogId"     button: opens <dialog class="t5-dialog">; [data-t5-close] closes it
     data-t5-print               button: window.print()
     data-t5-fit                 on .t5-sheet (A4 paper): shrinks it to fit narrow screens
     data-t5-donut               on .t5-donut: draws the ring from the legend next to it
                                 (ul.t5-legend > li.c-COLOUR[data-v="number"])
     data-t5-demo="message"      click shows a toast (prototype pages only)
     Ctrl/Cmd + K                focuses the first [data-t5-search] (or .t5-search input)
   Icons: <svg class="t5-ic"><use href="#t5-i-NAME"></use></svg>  (T5.icons lists names)
   ========================================================================== */
(function (window, document) {
  'use strict';
  if (window.T5) return;
  var root = document.documentElement;
  var KEY = 't5-theme', SIDE = 't5-side', NAVKEY = 't5-nav';
  function each(sel, fn, ctx) { [].forEach.call((ctx || document).querySelectorAll(sel), fn); }
  function byId(id) { return id ? document.getElementById(id) : null; }
  function inside(e, el) { var p = e.composedPath ? e.composedPath() : []; return p.indexOf(el) > -1 || el.contains(e.target); }
  function fire(el, type) { el.dispatchEvent(new Event(type, { bubbles: true })); }
  function store(k, v) { try { if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch (e) {} }
  function read(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (ch) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[ch]; }); }

  /* ---------- theme + rail (runs now, in <head>) ---------- */
  var saved = read(KEY); if (saved === 'dark' || saved === 'light') root.setAttribute('data-theme', saved);
  if (read(SIDE) === 'rail') root.setAttribute('data-t5-side', 'rail');
  var mq = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;
  function theme() { var a = root.getAttribute('data-theme'); return a || (mq && mq.matches ? 'dark' : 'light'); }
  function setTheme(v) { root.setAttribute('data-theme', v); store(KEY, v); syncTheme(); }
  function syncTheme() {
    var dark = theme() === 'dark';
    each('[data-t5-theme-toggle]', function (b) {
      var u = b.querySelector('use'); if (u) u.setAttribute('href', '#t5-i-' + (dark ? 'sun' : 'moon'));
      b.setAttribute('aria-label', dark ? 'เปลี่ยนเป็นโหมดสว่าง' : 'เปลี่ยนเป็นโหมดมืด');
      b.setAttribute('title', dark ? 'โหมดสว่าง' : 'โหมดมืด');
    });
  }

  /* ---------- icons (one source, injected as a sprite) ---------- */
  var DOT = function (x) { return 'M' + x + ' 11a1 1 0 1 0 0 2 1 1 0 0 0 0-2z'; };
  var CIRCLE = 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z';
  var ICONS = {
    grid: 'M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z',
    home: 'M3 11.5 12 4l9 7.5M5.5 10v10h13V10M9.5 20v-6h5v6',
    plus: 'M12 5v14M5 12h14',
    search: 'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM20 20l-4-4',
    list: 'M9 6h11M9 12h11M9 18h11M4.5 6h.01M4.5 12h.01M4.5 18h.01',
    file: 'M7 3h7l5 5v13H7zM14 3v5h5M10 13h6M10 17h6',
    box: 'M12 3 4 7v10l8 4 8-4V7zM4 7l8 4 8-4M12 11v10',
    task: 'M9 3.5h6v3H9zM15 5h3v16H6V5h3M9 14l2 2 4-4',
    cal: 'M4 6h16v14H4zM4 10h16M8 3v4M16 3v4',
    chart: 'M4 20h16M7 16v-5M12 16V7M17 16v-8',
    users: 'M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM2.5 20c0-3.5 3-5.5 6.5-5.5s6.5 2 6.5 5.5M16 4.5a3.5 3.5 0 0 1 0 6.5M18 14.6c2.2.6 3.5 2.4 3.5 5.4',
    user: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21c0-4 3.6-6.5 8-6.5s8 2.5 8 6.5',
    gear: 'M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6zM19.4 13.5a7.5 7.5 0 0 0 0-3l2-1.6-2-3.4-2.4 1a7.5 7.5 0 0 0-2.6-1.5L14 2.5h-4l-.4 2.5A7.5 7.5 0 0 0 7 6.5l-2.4-1-2 3.4 2 1.6a7.5 7.5 0 0 0 0 3l-2 1.6 2 3.4 2.4-1a7.5 7.5 0 0 0 2.6 1.5l.4 2.5h4l.4-2.5a7.5 7.5 0 0 0 2.6-1.5l2.4 1 2-3.4z',
    bell: 'M6 16v-5a6 6 0 1 1 12 0v5l2 2H4zM10 21h4',
    sun: 'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4',
    moon: 'M20 14.5A8.5 8.5 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z',
    menu: 'M4 7h16M4 12h16M4 17h16',
    x: 'M6 6l12 12M18 6 6 18',
    'arrow-right': 'M5 12h14M13 6l6 6-6 6',
    'arrow-left': 'M19 12H5M11 6l-6 6 6 6',
    'chev-down': 'M6 9l6 6 6-6',
    'chev-up': 'M6 15l6-6 6 6',
    'chev-right': 'M9 6l6 6-6 6',
    'chev-left': 'M15 6l-6 6 6 6',
    wrench: 'M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.6 2.6-2.4-.6-.6-2.4z',
    check: 'M5 12.5l4.5 4.5L19 7.5',
    'check-circle': CIRCLE + 'M8 12.5l2.7 2.7L16 9.8',
    'x-circle': CIRCLE + 'M9 9l6 6M15 9l-6 6',
    info: CIRCLE + 'M12 11v6M12 7.5v.5',
    clock: CIRCLE + 'M12 7v5l3 2',
    alert: 'M12 3 2 20h20zM12 10v4M12 17v.5',
    inbox: 'M3 13l3-8h12l3 8v6H3zM3 13h5l1 3h6l1-3h5',
    archive: 'M3 4h18v4H3zM5 8v12h14V8M10 12h4',
    building: 'M4 21V4h10v17M14 9h6v12M2 21h20M7.5 8h3M7.5 12h3M7.5 16h3',
    clip: 'M20 11.5l-8 8a5 5 0 0 1-7-7l8.5-8.5a3.3 3.3 0 0 1 4.7 4.7L9.7 17.2a1.7 1.7 0 0 1-2.4-2.4L15 7',
    maximize: 'M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5',
    minimize: 'M9 4v5H4M20 9h-5V4M15 20v-5h5M4 15h5v5',
    logout: 'M15 4h4v16h-4M10 8l-4 4 4 4M6 12h11',
    help: CIRCLE + 'M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .8-1 1.5v.7M12 17v.5',
    shield: 'M12 3l8 3v6c0 4.5-3.4 8.2-8 9-4.6-.8-8-4.5-8-9V6zM8.5 12l2.5 2.5 4.5-5',
    lock: 'M6 11h12v10H6zM8.5 11V7.5a3.5 3.5 0 0 1 7 0V11',
    eye: 'M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12zM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z',
    'eye-off': 'M3 3l18 18M10.6 5.1A10 10 0 0 1 12 5c6.5 0 10 7 10 7a17 17 0 0 1-3.2 4.1M6.6 6.6A17 17 0 0 0 2 12s3.5 7 10 7a9.6 9.6 0 0 0 5.4-1.6M9.9 9.9a3 3 0 0 0 4.2 4.2',
    upload: 'M12 16V4M7 9l5-5 5 5M4 16v4h16v-4',
    download: 'M12 4v12M7 11l5 5 5-5M4 20h16',
    image: 'M3 5h18v14H3zM3 16l5-5 4 4 3-3 6 6M15.5 8.5h.01',
    edit: 'M4 20h4L19 9l-4-4L4 16zM13.5 6.5l4 4',
    trash: 'M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v6M14 11v6',
    filter: 'M3 5h18l-7 8v6l-4 2v-8z',
    printer: 'M7 8V3h10v5M5 8h14a2 2 0 0 1 2 2v7h-4v4H7v-4H3v-7a2 2 0 0 1 2-2zM7 14h10',
    phone: 'M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z',
    pin: 'M12 21s-7-6.2-7-12a7 7 0 1 1 14 0c0 5.8-7 12-7 12zM12 6.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5z',
    mail: 'M3 5h18v14H3zM3 6l9 7 9-7',
    message: 'M4 5h16v11H9l-5 4z',
    send: 'M21 3 10 14M21 3l-7 18-4-7-7-4z',
    save: 'M5 4h11l3 3v13H5zM8 4v5h7V4M8 20v-6h8v6',
    refresh: 'M20 11a8 8 0 0 0-14.6-4.5L4 8M4 4v4h4M4 13a8 8 0 0 0 14.6 4.5L20 16M20 20v-4h-4',
    flag: 'M5 21V4M5 4h11l-2 4 2 4H5',
    swap: 'M4 8h13M14 4l4 4-4 4M20 16H7M10 12l-4 4 4 4',
    more: DOT(5) + DOT(12) + DOT(19)
  };
  function sprite() {
    if (byId('t5-sprite') || !document.body) return;
    var s = '<svg xmlns="http://www.w3.org/2000/svg" id="t5-sprite" aria-hidden="true" style="position:absolute;width:0;height:0;overflow:hidden">';
    Object.keys(ICONS).forEach(function (n) { s += '<symbol id="t5-i-' + n + '" viewBox="0 0 24 24"><path d="' + ICONS[n] + '"/></symbol>'; });
    document.body.insertAdjacentHTML('afterbegin', s + '</svg>');
  }

  /* ---------- toast ---------- */
  var toastEl, toastT;
  function toast(msg) {
    if (!toastEl) { toastEl = document.createElement('div'); toastEl.className = 't5-toast'; toastEl.setAttribute('role', 'status'); document.body.appendChild(toastEl); }
    toastEl.textContent = msg; toastEl.hidden = false;
    clearTimeout(toastT); toastT = setTimeout(function () { toastEl.hidden = true; }, 2600);
  }

  /* ---------- sidebar: rail (wide) / drawer (<=1024px) ---------- */
  var narrow = window.matchMedia ? window.matchMedia('(max-width:1024px)') : { matches: false };
  function side() { return document.querySelector('.t5-side'); }
  function isRail() { return root.getAttribute('data-t5-side') === 'rail' && !narrow.matches; }
  function railTitles() {
    var rail = isRail();
    each('.t5-nav__item', function (a) {
      var t = a.querySelector('.t5-nav__text');
      if (rail && t) a.setAttribute('title', t.textContent.trim()); else a.removeAttribute('title');
    });
  }
  function syncMenuButtons() {
    var s = side(), rail = root.getAttribute('data-t5-side') === 'rail';
    each('[data-t5-menu]', function (b) {
      if (narrow.matches) {
        var open = !!(s && s.classList.contains('is-open'));
        b.setAttribute('aria-expanded', open ? 'true' : 'false');
        b.setAttribute('aria-label', open ? 'ปิดเมนู' : 'เปิดเมนู');
      } else {
        b.setAttribute('aria-expanded', rail ? 'false' : 'true');
        b.setAttribute('aria-label', rail ? 'ขยายเมนูด้านซ้าย' : 'ย่อเมนูด้านซ้ายเหลือแต่ไอคอน');
      }
    });
  }
  function setDrawer(open, back) {
    var s = side(), sc = document.querySelector('[data-t5-scrim]'); if (!s) return;
    s.classList.toggle('is-open', open);
    if (sc) sc.hidden = !open;
    syncMenuButtons();
    if (open) { var f = s.querySelector('[aria-current="page"]') || s.querySelector('a,button'); if (f) f.focus(); }
    else if (back) { var m = document.querySelector('[data-t5-menu]'); if (m) m.focus(); }
  }
  function setRail(on) {
    if (on) root.setAttribute('data-t5-side', 'rail'); else root.removeAttribute('data-t5-side');
    store(SIDE, on ? 'rail' : null);
    railTitles(); syncMenuButtons();
  }
  function toggleMenu() {
    if (narrow.matches) { var s = side(); setDrawer(!(s && s.classList.contains('is-open'))); return; }
    setRail(root.getAttribute('data-t5-side') !== 'rail');
  }

  /* ---------- sidebar sub-menus ---------- */
  function navSaved() { try { return JSON.parse(read(NAVKEY)) || []; } catch (e) { return []; } }
  function setSub(btn, open, save) {
    var sub = byId(btn.getAttribute('aria-controls')); if (!sub) return;
    sub.hidden = !open; btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    if (!save) return;
    var list = navSaved().filter(function (id) { return id !== sub.id; });
    if (open) list.push(sub.id);
    store(NAVKEY, JSON.stringify(list));
  }
  function initSubs() {
    var savedSubs = navSaved();
    each('[data-t5-sub]', function (b) {
      var sub = byId(b.getAttribute('aria-controls')); if (!sub) return;
      setSub(b, !!sub.querySelector('[aria-current="page"]') || savedSubs.indexOf(sub.id) > -1, false);
    });
  }

  /* ---------- pop-overs ---------- */
  function closePops(except, back) {
    each('[data-t5-pop][aria-expanded="true"]', function (b) {
      if (b === except) return;
      var p = byId(b.getAttribute('data-t5-pop')); if (p) p.hidden = true;
      b.setAttribute('aria-expanded', 'false'); if (back) b.focus();
    });
  }
  function togglePop(b) {
    var p = byId(b.getAttribute('data-t5-pop')); if (!p) return;
    var open = p.hidden; closePops(b);
    p.hidden = !open; b.setAttribute('aria-expanded', open ? 'true' : 'false');
    if (open) { var f = p.querySelector('a,button'); if (f) f.focus(); }
  }

  /* ---------- full screen ---------- */
  function syncFull() {
    var on = !!document.fullscreenElement;
    each('[data-t5-fullscreen]', function (b) {
      var u = b.querySelector('use'); if (u) u.setAttribute('href', '#t5-i-' + (on ? 'minimize' : 'maximize'));
      b.setAttribute('aria-label', on ? 'ออกจากเต็มจอ' : 'แสดงเต็มจอ'); b.setAttribute('title', on ? 'ออกจากเต็มจอ' : 'เต็มจอ');
    });
  }
  function toggleFull() {
    if (!document.fullscreenEnabled) { toast('เบราว์เซอร์นี้ไม่รองรับการแสดงเต็มจอ'); return; }
    if (document.fullscreenElement) document.exitFullscreen(); else root.requestFullscreen().catch(function () {});
  }

  /* ---------- list filters: pill groups + search + selects ---------- */
  function filterList(id) {
    var list = byId(id); if (!list) return 0;
    var need = [];
    each('[data-t5-filters="' + id + '"]', function (g) {
      var p = g.querySelector('[data-t5-filter][aria-pressed="true"],[data-t5-filter][aria-current="true"]');
      var k = p ? p.getAttribute('data-t5-filter') : 'all'; if (k && k !== 'all') need.push(k);
    });
    each('[data-t5-match="' + id + '"]', function (s) { if (s.value) need.push(s.value); });
    var qEl = document.querySelector('[data-t5-search="' + id + '"]');
    var q = qEl ? qEl.value.trim().toLowerCase() : '';
    var shown = 0;
    each('[data-t5-kind]', function (r) {
      var kinds = ' ' + r.getAttribute('data-t5-kind') + ' ';
      var ok = need.every(function (k) { return kinds.indexOf(' ' + k + ' ') > -1; }) &&
        (!q || r.textContent.replace(/\s+/g, ' ').toLowerCase().indexOf(q) > -1);
      r.hidden = !ok; if (ok) shown++;
    }, list);
    each('[data-t5-filter-count="' + id + '"]', function (c) { c.textContent = shown; });
    each('[data-t5-empty="' + id + '"]', function (e) { e.hidden = shown > 0; });
    return shown;
  }
  function pickPill(p) {
    var g = p.closest('[data-t5-filters]'); if (!g) return;
    var cur = p.hasAttribute('aria-current') || g.hasAttribute('data-t5-current');
    each('[data-t5-filter]', function (x) {
      if (cur) { if (x === p) x.setAttribute('aria-current', 'true'); else x.removeAttribute('aria-current'); }
      else x.setAttribute('aria-pressed', x === p ? 'true' : 'false');
    }, g);
    filterList(g.getAttribute('data-t5-filters'));
  }
  function clearList(id) {
    each('[data-t5-filters="' + id + '"]', function (g) {
      var all = g.querySelector('[data-t5-filter="all"]'); if (all) pickPill(all);
    });
    each('[data-t5-search="' + id + '"],[data-t5-match="' + id + '"]', function (i) { i.value = ''; if (i.t5combo) i.t5combo.sync(); });
    filterList(id);
  }

  /* ---------- row selection + bulk bar ---------- */
  function syncChecks(id) {
    var boxes = [].slice.call(document.querySelectorAll('[data-t5-check="' + id + '"]'));
    var on = boxes.filter(function (b) { return b.checked; }).length;
    boxes.forEach(function (b) { var row = b.closest('tr,.t5-item'); if (row) row.classList.toggle('is-selected', b.checked); });
    each('[data-t5-check-all="' + id + '"]', function (a) { a.checked = on > 0 && on === boxes.length; a.indeterminate = on > 0 && on < boxes.length; });
    each('[data-t5-bulk="' + id + '"]', function (bar) {
      if (!bar.hasAttribute('data-t5-bulk-keep')) bar.hidden = !on;
      each('[data-t5-bulk-count]', function (c) { c.textContent = on; }, bar);
      each('[data-t5-need-check]', function (b) { b.disabled = !on; }, bar);
    });
    return on;
  }

  /* ---------- master-detail pick ---------- */
  function pick(item) {
    var g = item.getAttribute('data-t5-pick');
    each('[data-t5-pick="' + g + '"]', function (x) { if (x === item) x.setAttribute('aria-current', 'true'); else x.removeAttribute('aria-current'); });
    var data; try { data = JSON.parse(item.getAttribute('data-t5-fill') || '{}'); } catch (e) { data = {}; }
    each('[data-t5-detail="' + g + '"]', function (d) {
      Object.keys(data).forEach(function (k) { each('[data-t5-slot="' + k + '"]', function (s) { s.textContent = data[k]; }, d); });
    });
  }

  /* ---------- form validation ---------- */
  function fieldOf(c) { return c.closest('.t5-field') || c.parentNode; }
  function labelOf(f) {
    var l = f.querySelector('.t5-label'); if (!l) return '';
    var c = l.cloneNode(true); each('.t5-req,.t5-opt', function (x) { x.remove(); }, c);
    return c.textContent.trim();
  }
  function msgFor(c, form) {
    var pickType = c.tagName === 'SELECT' || c.type === 'radio' || c.type === 'checkbox';
    var empty = c.type === 'radio' ? !form.querySelector('input[name="' + c.name + '"]:checked')
      : c.type === 'checkbox' ? !c.checked : !c.value.trim();
    if (empty) return c.required ? (c.getAttribute('data-t5-msg') || (pickType ? 'กรุณาเลือก' : 'กรุณากรอก') + labelOf(fieldOf(c))) : '';
    if (c.checkValidity && !c.checkValidity()) return c.getAttribute('data-t5-msg-format') || 'รูปแบบ' + labelOf(fieldOf(c)) + 'ไม่ถูกต้อง';
    return '';
  }
  function mark(c, e, msg) {
    if (msg) {
      c.setAttribute('aria-invalid', 'true');
      var d = (c.getAttribute('aria-describedby') || '').split(' ');
      if (d.indexOf(e.id) < 0) c.setAttribute('aria-describedby', d.concat(e.id).join(' ').trim());
    } else c.removeAttribute('aria-invalid');
  }
  function setErr(f, msg, ctrls) {
    var e = f.querySelector('.t5-field__err');
    if (!e && msg) {
      e = document.createElement('p'); e.className = 't5-field__err';
      e.id = (ctrls[0].id || ctrls[0].name || 't5f' + Date.now()) + '-err'; f.appendChild(e);
    }
    if (e) { e.textContent = msg; e.hidden = !msg; }
    ctrls.forEach(function (c) { mark(c, e, msg); if (c.t5combo) mark(c.t5combo.input, e, msg); });
    var g = f.querySelector('.t5-choices,.t5-seg');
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
  function focusable(el) { return el && el.t5combo ? el.t5combo.input : el; }
  function submitForm(form, e) {
    e.preventDefault();
    form.setAttribute('data-t5-checked', '');
    var errs = validate(form), sum = form.querySelector('[data-t5-summary]');
    if (errs.length) {
      if (sum) {
        sum.innerHTML = '<svg class="t5-ic" aria-hidden="true"><use href="#t5-i-alert"></use></svg><div><b>กรุณาตรวจสอบ ' + errs.length + ' รายการ</b><ul>' +
          errs.map(function (x) { return '<li><a href="#' + esc(x.el.id) + '" data-t5-goto="' + esc(x.el.id) + '">' + esc(x.msg) + '</a></li>'; }).join('') + '</ul></div>';
        sum.hidden = false; sum.setAttribute('tabindex', '-1'); sum.focus();
      } else { var f0 = focusable(errs[0].el); if (f0) f0.focus(); }
      return;
    }
    if (sum) sum.hidden = true;
    var dlg = form.closest('dialog'); if (dlg && dlg.open) dlg.close();
    var ok = form.getAttribute('data-t5-ok'), next = form.getAttribute('data-t5-next');
    if (form.hasAttribute('data-t5-reset')) {
      form.reset(); form.removeAttribute('data-t5-checked'); syncCombos(form);
      each('[data-t5-counter]', count, form); each('.t5-files', function (l) { l.innerHTML = ''; }, form);
    }
    if (ok) toast(ok);
    if (next) setTimeout(function () { window.location.href = next; }, ok ? 900 : 0);
  }

  /* ---------- counters, file lists, autosave ---------- */
  function count(c) {
    var o = fieldOf(c).querySelector('.t5-field__count'); if (!o) return;
    o.textContent = c.value.length + '/' + (c.maxLength > 0 ? c.maxLength : '–');
  }
  function listFiles(inp) {
    var out = fieldOf(inp).querySelector('.t5-files'); if (!out) return;
    out.innerHTML = [].map.call(inp.files || [], function (f) {
      return '<li class="t5-file"><svg class="t5-ic t5-ic--sm" aria-hidden="true"><use href="#t5-i-clip"></use></svg><span>' + esc(f.name) +
        '</span><small>' + Math.max(1, Math.round(f.size / 1024)) + ' KB</small></li>';
    }).join('');
  }
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function autosave(form) {
    var st = byId(form.getAttribute('data-t5-autosave')); if (!st) return;
    st.classList.add('is-saving'); st.textContent = 'กำลังบันทึก…';
    clearTimeout(form.t5save);
    form.t5save = setTimeout(function () {
      var d = new Date(); st.classList.remove('is-saving'); st.classList.add('is-saved');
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
    var input = box.querySelector('input'), btn = box.querySelector('.t5-date__btn'); if (!input || !btn || box.t5cal) return;
    var iso = box.getAttribute('data-t5-date'), today = iso ? new Date(iso + 'T00:00:00') : new Date();
    if (isNaN(today)) today = new Date(); today.setHours(0, 0, 0, 0);
    var cal = document.createElement('div'); cal.className = 't5-cal'; cal.hidden = true;
    cal.setAttribute('role', 'dialog'); cal.setAttribute('aria-label', 'ปฏิทินเลือกวันที่');
    box.appendChild(cal); box.t5cal = cal;
    var view, focus;
    btn.setAttribute('aria-haspopup', 'dialog'); btn.setAttribute('aria-expanded', 'false');
    function render() {
      var y = view.getFullYear(), m = view.getMonth(), sel = parseTh(input.value);
      var start = new Date(y, m, 1 - new Date(y, m, 1).getDay());
      var h = '<div class="t5-cal__head"><button type="button" class="t5-cal__nav" data-nav="-1" aria-label="เดือนก่อนหน้า">‹</button>' +
        '<span class="t5-cal__title" aria-live="polite">' + TH_M[m] + ' ' + (y + 543) + '</span>' +
        '<button type="button" class="t5-cal__nav" data-nav="1" aria-label="เดือนถัดไป">›</button></div><div class="t5-cal__grid">';
      TH_D.forEach(function (d) { h += '<span class="t5-cal__dow" aria-hidden="true">' + d + '</span>'; });
      for (var i = 0; i < 42; i++) {
        var d = new Date(start.getFullYear(), start.getMonth(), start.getDate() + i);
        h += '<button type="button" class="t5-cal__day' + (d.getMonth() !== m ? ' is-other' : '') + (same(d, today) ? ' is-today' : '') +
          '" data-day="' + d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate() + '" aria-label="' + d.getDate() + ' ' + TH_M[d.getMonth()] + ' ' + (d.getFullYear() + 543) +
          '" aria-pressed="' + same(d, sel) + '" tabindex="' + (same(d, focus) ? 0 : -1) + '">' + d.getDate() + '</button>';
      }
      cal.innerHTML = h + '</div><div class="t5-cal__foot"><button type="button" data-today>วันนี้</button><button type="button" data-clear>ล้างค่า</button></div>';
    }
    function focusDay() { var b = cal.querySelector('.t5-cal__day[tabindex="0"]'); if (b) b.focus(); }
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
      var p = (t.getAttribute('data-day') || '').split('-'); if (p.length === 3) set(fmtTh(new Date(+p[0], +p[1] - 1, +p[2])));
    });
    cal.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); close(true); return; }
      if (!e.target.classList.contains('t5-cal__day')) return;
      var k = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 }[e.key];
      if (k) { e.preventDefault(); moveTo(new Date(focus.getFullYear(), focus.getMonth(), focus.getDate() + k)); return; }
      if (e.key === 'PageUp' || e.key === 'PageDown') {
        e.preventDefault(); var nd = new Date(focus.getFullYear(), focus.getMonth() + (e.key === 'PageUp' ? -1 : 1), 1);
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
    if (sel.t5combo || sel.tagName !== 'SELECT') return;
    var id = sel.id || (sel.id = 't5-combo-' + (++comboN));
    var first = sel.options[0], blank = first && first.value === '' ? first.text : '';
    var wrap = document.createElement('div'); wrap.className = 't5-combo';
    var inp = document.createElement('input');
    inp.type = 'text'; inp.className = 't5-input t5-combo__input'; inp.id = id + '-input'; inp.autocomplete = 'off';
    inp.setAttribute('role', 'combobox'); inp.setAttribute('aria-autocomplete', 'list');
    inp.setAttribute('aria-expanded', 'false'); inp.setAttribute('aria-controls', id + '-list');
    inp.placeholder = blank || 'พิมพ์เพื่อค้นหา…';
    if (sel.disabled) inp.disabled = true;
    if (sel.getAttribute('aria-describedby')) inp.setAttribute('aria-describedby', sel.getAttribute('aria-describedby'));
    var btn = document.createElement('button');
    btn.type = 'button'; btn.className = 't5-combo__btn'; btn.tabIndex = -1; btn.setAttribute('aria-label', 'แสดงตัวเลือกทั้งหมด');
    btn.innerHTML = '<svg class="t5-ic t5-ic--sm" aria-hidden="true"><use href="#t5-i-chev-down"></use></svg>';
    var list = document.createElement('ul');
    list.className = 't5-combo__list'; list.id = id + '-list'; list.setAttribute('role', 'listbox'); list.hidden = true;
    var lab = document.querySelector('label[for="' + id + '"]');
    if (lab) { lab.htmlFor = inp.id; if (!lab.id) lab.id = id + '-label'; list.setAttribute('aria-labelledby', lab.id); }
    else if (sel.getAttribute('aria-label')) inp.setAttribute('aria-label', sel.getAttribute('aria-label'));
    sel.parentNode.insertBefore(wrap, sel);
    wrap.appendChild(sel); wrap.appendChild(inp); wrap.appendChild(btn); wrap.appendChild(list);
    sel.classList.add('t5-combo__native'); sel.tabIndex = -1; sel.setAttribute('aria-hidden', 'true');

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
        if (it.g && it.g !== g) { g = it.g; h += '<li class="t5-combo__group" role="presentation">' + esc(g) + '</li>'; }
        var on = it.o.selected && (it.o.value !== '' || !sel.required);
        if (on) cur = i;
        h += '<li class="t5-combo__opt" role="option" id="' + id + '-o' + i + '" data-i="' + i + '" aria-selected="' + on + '"><span>' + hit(it.o.text, q) + '</span></li>';
      });
      list.innerHTML = h || '<li class="t5-combo__none" role="presentation">ไม่พบ “' + esc(q) + '”</li>';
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
    build(); sync();
    sel.t5combo = { input: inp, sync: sync, rebuild: function () { build(); sync(); } };
  }
  function syncCombos(ctx) { each('select.t5-combo__native', function (s) { if (s.t5combo) s.t5combo.sync(); }, ctx); }

  /* ---------- A4 sheet: shrink to fit narrow screens ---------- */
  function fit() {
    each('[data-t5-fit]', function (s) {
      s.style.zoom = '';
      var avail = s.parentNode.clientWidth - 24, w = s.offsetWidth;
      if (w > avail && avail > 0) s.style.zoom = (avail / w).toFixed(3);
    });
  }

  /* ---------- donut from its legend ---------- */
  var NS = 'http://www.w3.org/2000/svg';
  function donut(fig) {
    var legend = fig.parentNode.querySelector('.t5-legend'); if (!legend) return;
    var items = [].slice.call(legend.querySelectorAll('li[data-v]'));
    var total = items.reduce(function (s, li) { return s + (parseFloat(li.getAttribute('data-v')) || 0); }, 0);
    var svg = fig.querySelector('svg');
    if (!svg) { svg = document.createElementNS(NS, 'svg'); fig.insertBefore(svg, fig.firstChild); }
    svg.setAttribute('viewBox', '0 0 42 42'); svg.setAttribute('aria-hidden', 'true');
    while (svg.firstChild) svg.removeChild(svg.firstChild);
    var bg = document.createElementNS(NS, 'circle');
    bg.setAttribute('class', 't5-donut__bg'); bg.setAttribute('cx', 21); bg.setAttribute('cy', 21); bg.setAttribute('r', 15.9155);
    svg.appendChild(bg);
    if (!total) return;
    var gap = items.length > 1 ? 0.8 : 0, at = 0;
    items.forEach(function (li) {
      var v = parseFloat(li.getAttribute('data-v')) || 0, len = v / total * 100;
      if (len > 0) {
        var c = document.createElementNS(NS, 'circle'), dash = Math.max(len - gap, 0.01);
        c.setAttribute('class', 't5-donut__seg'); c.setAttribute('cx', 21); c.setAttribute('cy', 21); c.setAttribute('r', 15.9155);
        c.style.stroke = getComputedStyle(li).getPropertyValue('--c').trim() || 'currentColor';
        c.setAttribute('stroke-dasharray', dash + ' ' + (100 - dash));
        c.setAttribute('stroke-dashoffset', -at);
        svg.appendChild(c);
      }
      at += len;
    });
  }
  function drawDonuts() { each('[data-t5-donut]', donut); }

  /* ---------- events ---------- */
  var HOOKS = '[data-t5-theme-toggle],[data-t5-menu],[data-t5-scrim],[data-t5-sub],[data-t5-pop],[data-t5-fullscreen],[data-t5-filter],' +
    '[data-t5-clear],[data-t5-bulk-clear],[data-t5-pick],[data-t5-open],[data-t5-close],[data-t5-reveal],[data-t5-print],[data-t5-goto],[data-t5-demo]';
  document.addEventListener('click', function (e) {
    var t = e.target.closest ? e.target.closest(HOOKS) : null;
    var openPop = document.querySelector('.t5-pop:not([hidden])');
    if (openPop && !inside(e, openPop) && !(t && t.hasAttribute('data-t5-pop'))) closePops();
    if (!t) return;
    if (t.hasAttribute('data-t5-theme-toggle')) { setTheme(theme() === 'dark' ? 'light' : 'dark'); return; }
    if (t.hasAttribute('data-t5-menu')) { toggleMenu(); return; }
    if (t.hasAttribute('data-t5-scrim')) { setDrawer(false, true); return; }
    if (t.hasAttribute('data-t5-sub')) {
      if (isRail()) { setRail(false); setSub(t, true, true); return; }
      setSub(t, t.getAttribute('aria-expanded') !== 'true', true); return;
    }
    if (t.hasAttribute('data-t5-pop')) { togglePop(t); return; }
    if (t.hasAttribute('data-t5-fullscreen')) { toggleFull(); return; }
    if (t.hasAttribute('data-t5-filter')) { pickPill(t); return; }
    if (t.hasAttribute('data-t5-clear')) { clearList(t.getAttribute('data-t5-clear')); return; }
    if (t.hasAttribute('data-t5-bulk-clear')) {
      var bid = t.getAttribute('data-t5-bulk-clear');
      each('[data-t5-check="' + bid + '"]', function (b) { b.checked = false; }); syncChecks(bid); return;
    }
    if (t.hasAttribute('data-t5-pick')) {
      if (e.target.closest('input,label,select,textarea')) return;
      e.preventDefault(); pick(t); return;
    }
    if (t.hasAttribute('data-t5-open')) { var d = byId(t.getAttribute('data-t5-open')); if (d && d.showModal) { e.preventDefault(); d.showModal(); } return; }
    if (t.hasAttribute('data-t5-close')) { var dl = t.closest('dialog'); if (dl) { e.preventDefault(); dl.close(); } return; }
    if (t.hasAttribute('data-t5-reveal')) {
      var inp = byId(t.getAttribute('data-t5-reveal')); if (!inp) return;
      var show = inp.type === 'password'; inp.type = show ? 'text' : 'password';
      t.setAttribute('aria-pressed', show ? 'true' : 'false');
      t.setAttribute('aria-label', show ? 'ซ่อนรหัสผ่าน' : 'แสดงรหัสผ่าน');
      var u = t.querySelector('use'); if (u) u.setAttribute('href', '#t5-i-' + (show ? 'eye-off' : 'eye')); return;
    }
    if (t.hasAttribute('data-t5-print')) { window.print(); return; }
    if (t.hasAttribute('data-t5-goto')) {
      var g = focusable(byId(t.getAttribute('data-t5-goto'))); if (g) { e.preventDefault(); g.focus(); g.scrollIntoView({ block: 'center' }); } return;
    }
    if (t.hasAttribute('data-t5-demo')) { e.preventDefault(); toast(t.getAttribute('data-t5-demo') || 'ตัวอย่างเท่านั้น'); }
  });
  document.addEventListener('input', function (e) {
    var t = e.target; if (!t.hasAttribute) return;
    if (t.hasAttribute('data-t5-search')) filterList(t.getAttribute('data-t5-search'));
    if (t.hasAttribute('data-t5-counter')) count(t);
    var f = t.form || t.closest('form'); if (!f) return;
    if (f.hasAttribute('data-t5-validate') && f.hasAttribute('data-t5-checked')) validate(f, t);
    if (f.hasAttribute('data-t5-autosave')) autosave(f);
  });
  document.addEventListener('change', function (e) {
    var t = e.target; if (!t.hasAttribute) return;
    if (t.hasAttribute('data-t5-match')) filterList(t.getAttribute('data-t5-match'));
    if (t.hasAttribute('data-t5-check-all')) {
      var id = t.getAttribute('data-t5-check-all');
      each('[data-t5-check="' + id + '"]', function (b) { if (!b.closest('[hidden]')) b.checked = t.checked; });
      syncChecks(id);
    }
    if (t.hasAttribute('data-t5-check')) syncChecks(t.getAttribute('data-t5-check'));
    if (t.hasAttribute('data-t5-files')) listFiles(t);
    var f = t.form || t.closest('form'); if (!f) return;
    if (f.hasAttribute('data-t5-validate') && f.hasAttribute('data-t5-checked')) validate(f, t);
    if (f.hasAttribute('data-t5-autosave') && !t.hasAttribute('data-t5-counter')) autosave(f);
  });
  document.addEventListener('reset', function (e) { setTimeout(function () { syncCombos(e.target); }, 0); });
  document.addEventListener('submit', function (e) { if (e.target.hasAttribute('data-t5-validate')) submitForm(e.target, e); });
  ['dragenter', 'dragover'].forEach(function (n) {
    document.addEventListener(n, function (e) { var u = e.target.closest && e.target.closest('.t5-upload'); if (u) u.classList.add('is-drag'); });
  });
  ['dragleave', 'drop'].forEach(function (n) {
    document.addEventListener(n, function (e) { var u = e.target.closest && e.target.closest('.t5-upload'); if (u) u.classList.remove('is-drag'); });
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      if (document.querySelector('[data-t5-pop][aria-expanded="true"]')) { closePops(null, true); return; }
      var s = side(); if (s && s.classList.contains('is-open')) setDrawer(false, true);
    }
    if ((e.ctrlKey || e.metaKey) && (e.key === 'k' || e.key === 'K')) {
      var q = document.querySelector('[data-t5-search]') || document.querySelector('.t5-search input');
      if (q && q.offsetParent) { e.preventDefault(); q.focus(); if (q.select) q.select(); }
    }
  });
  document.addEventListener('fullscreenchange', syncFull);
  if (narrow.addEventListener) narrow.addEventListener('change', function () { setDrawer(false); railTitles(); syncMenuButtons(); });
  if (mq && mq.addEventListener) mq.addEventListener('change', function () { syncTheme(); drawDonuts(); });
  /* donut colours come from CSS tokens: redraw after a theme switch */
  if (window.MutationObserver) new MutationObserver(drawDonuts).observe(root, { attributes: true, attributeFilter: ['data-theme'] });

  function init() {
    sprite(); syncTheme(); syncFull(); initSubs(); railTitles(); syncMenuButtons(); drawDonuts();
    each('[data-t5-date]', datePicker);
    each('select[data-t5-combo]', combo);
    each('[data-t5-counter]', count);
    each('[data-t5-filters]', function (g) { filterList(g.getAttribute('data-t5-filters')); });
    var ids = {}; each('[data-t5-check]', function (b) { ids[b.getAttribute('data-t5-check')] = 1; });
    Object.keys(ids).forEach(syncChecks);
    each('.t5-dialog', function (d) { d.addEventListener('click', function (e) { if (e.target === d) d.close(); }); });
    fit(); window.addEventListener('resize', fit);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();

  window.T5 = {
    theme: { get: theme, set: setTheme },
    toast: toast,
    icons: Object.keys(ICONS),
    side: { toggle: toggleMenu, drawer: setDrawer, rail: setRail },
    filter: filterList,
    checks: syncChecks,
    pick: pick,
    validate: validate,
    date: { format: fmtTh, parse: parseTh },
    combo: { init: combo, sync: syncCombos },
    donut: drawDonuts
  };
})(window, document);
