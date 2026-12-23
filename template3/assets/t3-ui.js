/*!
 * t3-ui.js v1.0.0 - Template 3 runtime (vanilla JS, ES2018, no dependencies). Pair with assets/t3-ui.css.
 * Owns the icon sprite, the small charts and every interactive behaviour. Public API: window.T3 only.
 *
 * INCLUDE - in <head>, NOT defer/async (the saved theme and sidebar state are applied before first paint):
 *   <link rel="stylesheet" href="/template/template3/assets/t3-ui.css?v=1.0.0">
 *   <script src="/template/template3/assets/t3-ui.js?v=1.0.0"></script>
 *
 * DATA ATTRIBUTES
 *   data-t3-theme-toggle        Light/dark switch (aria-pressed="true" while dark). Saved in localStorage "t3-theme".
 *   data-t3-sidebar-toggle      >=1024px: collapse the sidebar to an icon rail (saved in "t3-sidebar").
 *                               <1024px: open/close the off-canvas sidebar. data-t3-sidebar-close closes it.
 *   .t3-nav__toggle             Sidebar group: aria-controls=<sub id>, the sub carries [hidden] while closed.
 *                               A group that holds the current page opens by itself.
 *   data-t3-popover="id"        Opens/closes the .t3-popover with that id (click outside or Esc closes).
 *   data-t3-pressed-group       Container: one [aria-pressed] button pressed at a time. Fires "t3:change".
 *   data-t3-clock               <time>: live HH:MM.
 *   data-t3-spark="7,9,8,..."   <svg class="t3-spark">: sparkline with a soft fill (colour = currentColor).
 *   data-t3-area                div.t3-chart: smooth area/line chart with hover tooltip.
 *                                 data-labels="1|2|3"   data-unit="งาน"   data-label-prefix="วันที่ "
 *                                 data-series='[{"name":"แจ้งใหม่","color":"var(--t3-c1)","values":[7,9,8]}]'
 *                                 A series with "fill":false is drawn as a line only.
 *   data-t3-donut               div.t3-donut: draws the ring from its .t3-statlist items
 *                                 <li data-value="96" style="--c:var(--t3-success)">...</li>
 *                               Optional data-t3-caption="รายการ" (text under the total).
 *   data-t3-demo="ข้อความ"       DEMO ONLY: shows a toast instead of doing anything (remove in a real system).
 *
 *   LIST (everything inside one [data-t3-list]; works on the rows of this page, a real system filters on the server)
 *   data-t3-row="pending late type-air"   Row (or card): the words the filters look for.
 *   data-t3-filter="pending"    [aria-pressed] button in a data-t3-pressed-group; "" = all.
 *   data-t3-match               <select>: its value is one more word the row must have.
 *   data-t3-q                   Search box: looks in the text of the row.
 *   data-t3-shown, data-t3-empty, data-t3-clear   Number of rows left, block shown at 0, button that clears
 *                               (put [hidden] on it; it shows while something is filtered).
 *   data-t3-check-all, data-t3-check   Check boxes. data-t3-bulk (bar), data-t3-bulk-count, data-t3-bulk-clear.
 *   Address: ?q=text fills the search box, ?status=late presses that filter.
 *
 *   FORM
 *   data-t3-validate            <form novalidate>: checks [required], [pattern] and type=email on submit, puts a
 *                               .t3-err under the field and goes to the first one. The server checks again.
 *                                 data-t3-msg="..." / data-t3-msg-format="..." on a control: own wording
 *                                 data-t3-summary   .t3-note--danger in the form: list of what to correct
 *                                 DEMO ONLY: data-t3-ok="toast"  data-t3-next="page.html"  data-t3-reset
 *   data-t3-counter             input/textarea with maxlength: fills the .t3-count of its field.
 *   data-t3-files               input[type=file]: lists what was picked in the .t3-files of its field.
 *   data-t3-date="2025-05-15"   .t3-inset with a text field and .t3-inset__btn: Buddhist-era calendar dd/mm/yyyy
 *                               (the value = today; leave it empty for the date of the computer).
 *   data-t3-combo               <select>: searchable; the select keeps its value and is what gets posted.
 *   data-t3-reveal="id"         Button: shows or hides the password in that field.
 *
 *   OTHER
 *   data-t3-open="id", data-t3-close   Opens / closes a <dialog class="t3-dialog">.
 *   data-t3-back                <a href="dashboard.html" data-t3-back>: one page back; the href is used when the
 *                               page was opened directly.
 *   data-t3-print               Button: print dialog. data-t3-fit: .t3-paper shrinks to a narrow screen (not in print).
 *   data-t3-page-name           DEMO ONLY (starter.html?menu=key): takes the name of the menu item that led here.
 *
 * FUNCTIONS  T3.setTheme('light'|'dark')  T3.theme()  T3.toast(text)  T3.refresh(root?)  T3.icons
 *            T3.filter(listElement)  T3.validate(form)  T3.date.format(Date)  T3.date.parse('15/05/2568')
 * Ctrl+K (or /) focuses the topbar search.
 */
(function () {
  'use strict';
  if (window.T3 && window.T3.version) return;

  var doc = document;
  var root = doc.documentElement;
  var THEME_KEY = 't3-theme';
  var SIDEBAR_KEY = 't3-sidebar';
  var seq = 0;

  /* ---- 1. State applied before first paint ---- */
  try {
    var savedTheme = localStorage.getItem(THEME_KEY);
    if ((savedTheme === 'light' || savedTheme === 'dark') && !root.hasAttribute('data-theme')) root.setAttribute('data-theme', savedTheme);
    if (localStorage.getItem(SIDEBAR_KEY) === 'collapsed') root.setAttribute('data-t3-sidebar', 'collapsed');
  } catch (e) { /* storage blocked: defaults */ }

  function theme() {
    var t = root.getAttribute('data-theme');
    if (t === 'light' || t === 'dark') return t;
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }
  function setTheme(t) {
    root.setAttribute('data-theme', t === 'dark' ? 'dark' : 'light');
    try { localStorage.setItem(THEME_KEY, t); } catch (e) { /* not saved */ }
    syncButtons();
  }
  function isDesktop() { return window.matchMedia('(min-width: 1024px)').matches; }
  function syncButtons() {
    var dark = theme() === 'dark';
    doc.querySelectorAll('[data-t3-theme-toggle]').forEach(function (b) { b.setAttribute('aria-pressed', dark ? 'true' : 'false'); });
    var app = doc.querySelector('.t3-app');
    var open = isDesktop() ? root.getAttribute('data-t3-sidebar') !== 'collapsed' : !!(app && app.classList.contains('is-nav-open'));
    doc.querySelectorAll('[data-t3-sidebar-toggle]').forEach(function (b) { b.setAttribute('aria-expanded', open ? 'true' : 'false'); });
  }

  /* ---- 2. Icons (lucide 24x24 strokes; ISC licence) ---- */
  var ICONS = {
    'armchair': '<path d="M19 9V6a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v3"/><path d="M3 16a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-5a2 2 0 0 0-4 0v1.5a.5.5 0 0 1-.5.5h-9a.5.5 0 0 1-.5-.5V11a2 2 0 0 0-4 0z"/><path d="M5 18v2"/><path d="M19 18v2"/>',
    'arrow-left': '<path d="m12 19-7-7 7-7"/><path d="M19 12H5"/>',
    'arrow-right': '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
    'bell': '<path d="M10.268 21a2 2 0 0 0 3.464 0"/><path d="M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326"/>',
    'building': '<path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18"/><path d="M4 22h16"/><path d="M10 6h.01"/><path d="M14 6h.01"/><path d="M10 10h.01"/><path d="M14 10h.01"/><path d="M10 14h.01"/><path d="M14 14h.01"/><path d="M10 22v-4h4v4"/>',
    'calendar-days': '<path d="M8 2v4"/><path d="M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18"/><path d="M8 14h.01"/><path d="M12 14h.01"/><path d="M16 14h.01"/><path d="M8 18h.01"/><path d="M12 18h.01"/><path d="M16 18h.01"/>',
    'chart-column': '<path d="M3 3v16a2 2 0 0 0 2 2h16"/><path d="M18 17V9"/><path d="M13 17V5"/><path d="M8 17v-3"/>',
    'check': '<path d="M20 6 9 17l-5-5"/>',
    'chevron-down': '<path d="m6 9 6 6 6-6"/>',
    'chevron-left': '<path d="m15 18-6-6 6-6"/>',
    'chevron-right': '<path d="m9 18 6-6-6-6"/>',
    'circle-alert': '<circle cx="12" cy="12" r="10"/><path d="M12 8v4"/><path d="M12 16h.01"/>',
    'circle-check': '<circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/>',
    'circle-help': '<circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><path d="M12 17h.01"/>',
    'clipboard-list': '<rect width="8" height="4" x="8" y="2" rx="1" ry="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="M12 11h4"/><path d="M12 16h4"/><path d="M8 11h.01"/><path d="M8 16h.01"/>',
    'clock': '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
    'cloud-sun': '<path d="M12 2v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="M20 12h2"/><path d="m19.07 4.93-1.41 1.41"/><path d="M15.947 12.65a4 4 0 0 0-5.925-4.128"/><path d="M13 22H7a5 5 0 1 1 4.9-6H13a3 3 0 0 1 0 6Z"/>',
    'database': '<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5V19A9 3 0 0 0 21 19V5"/><path d="M3 12A9 3 0 0 0 21 12"/>',
    'download': '<path d="M12 15V3"/><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5"/>',
    'eye': '<path d="M2.06 12.35a1 1 0 0 1 0-.7 10.75 10.75 0 0 1 19.88 0 1 1 0 0 1 0 .7 10.75 10.75 0 0 1-19.88 0"/><circle cx="12" cy="12" r="3"/>',
    'eye-off': '<path d="M10.73 5.08a10.74 10.74 0 0 1 11.2 6.57 1 1 0 0 1 0 .7 10.75 10.75 0 0 1-1.44 2.49"/><path d="M14.08 14.16a3 3 0 0 1-4.24-4.24"/><path d="M17.48 17.5a10.75 10.75 0 0 1-15.42-5.15 1 1 0 0 1 0-.7 10.75 10.75 0 0 1 4.45-5.14"/><path d="m2 2 20 20"/>',
    'file-text': '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/>',
    'image': '<rect width="18" height="18" x="3" y="3" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.09-3.09a2 2 0 0 0-2.82 0L6 21"/>',
    'image-up': '<path d="M10.3 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v10l-3.1-3.1a2 2 0 0 0-2.81.01L6 21"/><path d="m14 19.5 3-3 3 3"/><path d="M17 22v-5.5"/><circle cx="9" cy="9" r="2"/>',
    'inbox': '<path d="M22 12h-6l-2 3h-4l-2-3H2"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/>',
    'info': '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>',
    'key': '<path d="M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z"/><circle cx="16.5" cy="7.5" r=".5" fill="currentColor"/>',
    'laptop': '<path d="M18 5a2 2 0 0 1 2 2v8.526a2 2 0 0 0 .212.897l1.068 2.127a1 1 0 0 1-.9 1.45H3.62a1 1 0 0 1-.9-1.45l1.068-2.127A2 2 0 0 0 4 15.526V7a2 2 0 0 1 2-2z"/><path d="M20.054 15.987H3.946"/>',
    'layout-dashboard': '<rect width="7" height="9" x="3" y="3" rx="1"/><rect width="7" height="5" x="14" y="3" rx="1"/><rect width="7" height="9" x="14" y="12" rx="1"/><rect width="7" height="5" x="3" y="16" rx="1"/>',
    'layout-grid': '<rect width="7" height="7" x="3" y="3" rx="1"/><rect width="7" height="7" x="14" y="3" rx="1"/><rect width="7" height="7" x="14" y="14" rx="1"/><rect width="7" height="7" x="3" y="14" rx="1"/>',
    'lock': '<rect width="18" height="11" x="3" y="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
    'log-in': '<path d="m10 17 5-5-5-5"/><path d="M15 12H3"/><path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"/>',
    'log-out': '<path d="m16 17 5-5-5-5"/><path d="M21 12H9"/><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>',
    'menu': '<path d="M4 12h16"/><path d="M4 6h16"/><path d="M4 18h16"/>',
    'monitor': '<rect width="20" height="14" x="2" y="3" rx="2"/><path d="M8 21h8"/><path d="M12 17v4"/>',
    'moon': '<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>',
    'package': '<path d="m7.5 4.27 9 5.15"/><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/>',
    'panel-left': '<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M9 3v18"/>',
    'pencil': '<path d="M21.17 6.81a1 1 0 0 0-3.98-3.98L3.84 16.17a2 2 0 0 0-.5.83l-1.32 4.35a.5.5 0 0 0 .62.62l4.35-1.32a2 2 0 0 0 .83-.5z"/><path d="m15 5 4 4"/>',
    'phone': '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>',
    'plus': '<path d="M5 12h14"/><path d="M12 5v14"/>',
    'printer': '<path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><path d="M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6"/><rect x="6" y="14" width="12" height="8" rx="1"/>',
    'projector': '<path d="M5 7 3 5"/><path d="M9 6V3"/><path d="m13 7 2-2"/><circle cx="9" cy="13" r="3"/><path d="M11.83 12H20a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-4a2 2 0 0 1 2-2h2.17"/><path d="M16 16h2"/>',
    'quote': '<path d="M16 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z"/><path d="M5 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z"/>',
    'save': '<path d="M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z"/><path d="M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7"/><path d="M7 3v4a1 1 0 0 0 1 1h7"/>',
    'scan-line': '<path d="M3 7V5a2 2 0 0 1 2-2h2"/><path d="M17 3h2a2 2 0 0 1 2 2v2"/><path d="M21 17v2a2 2 0 0 1-2 2h-2"/><path d="M7 21H5a2 2 0 0 1-2-2v-2"/><path d="M7 12h10"/>',
    'search': '<path d="m21 21-4.34-4.34"/><circle cx="11" cy="11" r="8"/>',
    'send': '<path d="M14.54 21.69a.5.5 0 0 0 .93-.03l6.5-19a.5.5 0 0 0-.63-.63l-19 6.5a.5.5 0 0 0-.03.93l7.93 3.18a2 2 0 0 1 1.11 1.11z"/><path d="m21.85 2.15-10.94 10.94"/>',
    'settings': '<path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/>',
    'shield-check': '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/>',
    'sun': '<circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/>',
    'timer': '<path d="M10 2h4"/><path d="M12 14l3-3"/><circle cx="12" cy="14" r="8"/>',
    'trending-down': '<path d="M16 17h6v-6"/><path d="m22 17-8.5-8.5-5 5L2 7"/>',
    'trending-up': '<path d="M16 7h6v6"/><path d="m22 7-8.5 8.5-5-5L2 17"/>',
    'triangle-alert': '<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4"/><path d="M12 17h.01"/>',
    'user': '<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
    'user-check': '<path d="m16 11 2 2 4-4"/><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/>',
    'wind': '<path d="M12.8 19.6A2 2 0 1 0 14 16H2"/><path d="M17.5 8a2.5 2.5 0 1 1 2 4H2"/><path d="M9.8 4.4A2 2 0 1 1 11 8H2"/>',
    'wrench': '<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>',
    'x': '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
    'zap': '<path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"/>'
  };

  function injectSprite() {
    if (doc.getElementById('t3-sprite')) return;
    var s = '<svg xmlns="http://www.w3.org/2000/svg" id="t3-sprite" aria-hidden="true" focusable="false" style="position:absolute;width:0;height:0;overflow:hidden">';
    Object.keys(ICONS).forEach(function (k) { s += '<symbol id="t3-i-' + k + '" viewBox="0 0 24 24">' + ICONS[k] + '</symbol>'; });
    doc.body.insertAdjacentHTML('afterbegin', s + '</svg>');
  }

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; });
  }
  function fmt(n) { return Number(n).toLocaleString('th-TH'); }

  /* ---- 3. Charts ---- */
  // Monotone cubic path through the points (no overshoot below the baseline).
  function smooth(p) {
    var n = p.length, i, d = [], m = [];
    if (n < 3) return 'M' + p.map(function (q) { return q[0].toFixed(2) + ',' + q[1].toFixed(2); }).join('L');
    for (i = 0; i < n - 1; i++) d[i] = (p[i + 1][1] - p[i][1]) / (p[i + 1][0] - p[i][0]);
    m[0] = d[0];
    m[n - 1] = d[n - 2];
    for (i = 1; i < n - 1; i++) m[i] = d[i - 1] * d[i] <= 0 ? 0 : (d[i - 1] + d[i]) / 2;
    for (i = 0; i < n - 1; i++) {
      if (d[i] === 0) { m[i] = 0; m[i + 1] = 0; continue; }
      var a = m[i] / d[i], b = m[i + 1] / d[i], s = a * a + b * b;
      if (s > 9) { var t = 3 / Math.sqrt(s); m[i] = t * a * d[i]; m[i + 1] = t * b * d[i]; }
    }
    var out = 'M' + p[0][0].toFixed(2) + ',' + p[0][1].toFixed(2);
    for (i = 0; i < n - 1; i++) {
      var h = (p[i + 1][0] - p[i][0]) / 3;
      out += 'C' + (p[i][0] + h).toFixed(2) + ',' + (p[i][1] + m[i] * h).toFixed(2) + ' ' +
        (p[i + 1][0] - h).toFixed(2) + ',' + (p[i + 1][1] - m[i + 1] * h).toFixed(2) + ' ' +
        p[i + 1][0].toFixed(2) + ',' + p[i + 1][1].toFixed(2);
    }
    return out;
  }
  function niceStep(raw) {
    var pow = Math.pow(10, Math.floor(Math.log(raw) / Math.LN10)), f = raw / pow;
    return (f <= 1 ? 1 : f <= 2 ? 2 : f <= 2.5 ? 2.5 : f <= 5 ? 5 : 10) * pow;
  }

  function renderSpark(svg) {
    var vals = (svg.getAttribute('data-t3-spark') || '').split(',').map(Number).filter(function (v) { return isFinite(v); });
    if (vals.length < 2) return;
    var min = Math.min.apply(null, vals), max = Math.max.apply(null, vals), span = (max - min) || 1, n = vals.length;
    var id = 't3s' + (++seq);
    var pts = vals.map(function (v, i) { return [i * 100 / (n - 1), 5 + (1 - (v - min) / span) * 20]; });
    var d = smooth(pts);
    svg.setAttribute('viewBox', '0 0 100 32');
    svg.setAttribute('preserveAspectRatio', 'none');
    svg.innerHTML = '<defs><linearGradient id="' + id + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="currentColor" stop-opacity=".2"/><stop offset="1" stop-color="currentColor" stop-opacity="0"/></linearGradient></defs>' +
      '<path d="' + d + 'L100,32L0,32Z" fill="url(#' + id + ')"/>' +
      '<path d="' + d + '" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" vector-effect="non-scaling-stroke"/>';
  }

  function renderArea(el) {
    var labels = (el.getAttribute('data-labels') || '').split('|');
    var series;
    try { series = JSON.parse(el.getAttribute('data-series') || '[]'); } catch (e) { series = []; }
    if (!series.length || !series[0].values || series[0].values.length < 2) return;
    var unit = el.getAttribute('data-unit') || '';
    var prefix = el.getAttribute('data-label-prefix') || '';
    var n = series[0].values.length;
    var W = Math.max(el.clientWidth, 240), H = el.clientHeight || 264;
    var pl = 30, pr = 10, pt = 10, pb = 26, iw = W - pl - pr, ih = H - pt - pb;
    var max = 0;
    series.forEach(function (s) { s.values.forEach(function (v) { if (v > max) max = v; }); });
    var step = niceStep((max || 1) / 4), top = Math.ceil((max || 1) / step) * step;
    function x(i) { return pl + i * iw / (n - 1); }
    function y(v) { return pt + ih - v / top * ih; }
    var uid = 't3a' + (++seq);

    var svg = '<svg viewBox="0 0 ' + W + ' ' + H + '" aria-hidden="true" focusable="false"><defs>';
    series.forEach(function (s, k) {
      svg += '<linearGradient id="' + uid + k + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:' + esc(s.color) + ';stop-opacity:.24"/><stop offset="1" style="stop-color:' + esc(s.color) + ';stop-opacity:0"/></linearGradient>';
    });
    svg += '</defs>';
    for (var t = 0; t <= top + 1e-9; t += step) {
      var gy = y(t).toFixed(1);
      svg += '<line class="t3-chart__grid" x1="' + pl + '" x2="' + (W - pr) + '" y1="' + gy + '" y2="' + gy + '"/>' +
        '<text class="t3-chart__axis" x="' + (pl - 8) + '" y="' + (y(t) + 4).toFixed(1) + '" text-anchor="end">' + fmt(t) + '</text>';
    }
    var every = Math.max(1, Math.ceil(n / Math.max(2, Math.floor(iw / 48))));
    for (var i = 0; i < n; i++) {
      if (i % every) continue;
      svg += '<text class="t3-chart__axis" x="' + x(i).toFixed(1) + '" y="' + (H - 6) + '" text-anchor="middle">' + esc(labels[i] || '') + '</text>';
    }
    series.forEach(function (s, k) {
      var d = smooth(s.values.map(function (v, j) { return [x(j), y(v)]; }));
      if (s.fill !== false) svg += '<path d="' + d + 'L' + x(n - 1).toFixed(2) + ',' + y(0).toFixed(2) + 'L' + x(0).toFixed(2) + ',' + y(0).toFixed(2) + 'Z" fill="url(#' + uid + k + ')"/>';
      svg += '<path class="t3-chart__line" d="' + d + '" style="stroke:' + esc(s.color) + '"/>';
    });
    svg += '<g data-hover hidden><line class="t3-chart__guide" y1="' + pt + '" y2="' + (pt + ih) + '"/>';
    series.forEach(function (s) { svg += '<circle class="t3-chart__dot" r="5" style="fill:' + esc(s.color) + '"/>'; });
    svg += '</g></svg><div class="t3-chart__tip" hidden></div>';
    el.innerHTML = svg;

    var hover = el.querySelector('[data-hover]'), guide = hover.querySelector('line'), dots = hover.querySelectorAll('circle'), tip = el.querySelector('.t3-chart__tip');
    function show(idx) {
      var px = x(idx);
      hover.removeAttribute('hidden');
      guide.setAttribute('x1', px); guide.setAttribute('x2', px);
      var html = '<div class="t3-chart__tip-title">' + esc(prefix + (labels[idx] || '')) + '</div>';
      series.forEach(function (s, k) {
        dots[k].setAttribute('cx', px); dots[k].setAttribute('cy', y(s.values[idx]));
        html += '<div class="t3-chart__tip-row" style="--c:' + esc(s.color) + '">' + esc(s.name) + '<b>' + fmt(s.values[idx]) + (unit ? ' ' + esc(unit) : '') + '</b></div>';
      });
      tip.innerHTML = html;
      tip.hidden = false;
      var scale = el.clientWidth / W, half = tip.offsetWidth / 2;
      tip.style.left = Math.min(Math.max(px * scale, half + 4), el.clientWidth - half - 4) + 'px';
    }
    function hide() { hover.setAttribute('hidden', ''); tip.hidden = true; }
    el.onpointermove = function (e) {
      var r = el.getBoundingClientRect(), px = (e.clientX - r.left) * (W / r.width);
      show(Math.max(0, Math.min(n - 1, Math.round((px - pl) / (iw / (n - 1))))));
    };
    el.onpointerleave = hide;
  }

  function renderDonut(box) {
    var items = box.querySelectorAll('[data-value]'), data = [], total = 0;
    items.forEach(function (li, i) {
      var v = parseFloat(String(li.getAttribute('data-value')).replace(/,/g, '')) || 0;
      data.push({ v: v, c: li.style.getPropertyValue('--c').trim() || 'var(--t3-c' + ((i % 6) + 1) + ')', label: li.textContent.replace(/\s+/g, ' ').trim() });
      total += v;
    });
    var r = 66, w = 18, C = 2 * Math.PI * r, parts = data.filter(function (d) { return d.v > 0; }).length, gap = parts > 1 ? 3 : 0;
    var svg = '<svg viewBox="0 0 176 176" aria-hidden="true" focusable="false"><circle class="t3-donut__track" cx="88" cy="88" r="' + r + '" stroke-width="' + w + '"/>';
    var off = 0;
    data.forEach(function (d) {
      if (!d.v || !total) return;
      var len = d.v / total * C, dash = Math.max(len - gap, 1);
      svg += '<circle class="t3-donut__seg" cx="88" cy="88" r="' + r + '" stroke-width="' + w + '" style="stroke:' + esc(d.c) + '" stroke-dasharray="' + dash.toFixed(2) + ' ' + (C - dash).toFixed(2) + '" stroke-dashoffset="' + (-(off + gap / 2)).toFixed(2) + '"><title>' + esc(d.label) + '</title></circle>';
      off += len;
    });
    svg += '</svg>';
    var caption = box.getAttribute('data-t3-caption');
    var chart = box.querySelector('.t3-donut__chart');
    if (!chart) {
      chart = doc.createElement('div');
      chart.className = 't3-donut__chart';
      box.insertBefore(chart, box.firstChild);
    }
    chart.innerHTML = svg + '<div class="t3-donut__center"><span class="t3-donut__total">' + fmt(total) + '</span>' + (caption ? '<span class="t3-donut__caption">' + esc(caption) + '</span>' : '') + '</div>';
  }

  /* ---- 4. Toast ---- */
  function toast(text) {
    var host = doc.querySelector('.t3-toasts');
    if (!host) {
      host = doc.createElement('div');
      host.className = 't3-toasts';
      host.setAttribute('role', 'status');
      host.setAttribute('aria-live', 'polite');
      doc.body.appendChild(host);
    }
    var item = doc.createElement('div');
    item.className = 't3-toast';
    item.textContent = text;
    host.appendChild(item);
    setTimeout(function () { item.remove(); }, 2600);
  }

  /* ---- 5. Popovers + sidebar ---- */
  function closePopovers(except) {
    doc.querySelectorAll('[data-t3-popover][aria-expanded="true"]').forEach(function (b) {
      if (b === except) return;
      var p = doc.getElementById(b.getAttribute('data-t3-popover'));
      if (p) p.hidden = true;
      b.setAttribute('aria-expanded', 'false');
    });
  }
  function closeNav() {
    var app = doc.querySelector('.t3-app');
    if (app) app.classList.remove('is-nav-open');
    syncButtons();
  }
  function setGroup(button, open) {
    var sub = doc.getElementById(button.getAttribute('aria-controls'));
    button.setAttribute('aria-expanded', open ? 'true' : 'false');
    if (sub) sub.hidden = !open;
  }
  function press(button) {
    var box = button.closest('[data-t3-pressed-group]');
    box.querySelectorAll('[aria-pressed]').forEach(function (b) { b.setAttribute('aria-pressed', b === button ? 'true' : 'false'); });
    box.dispatchEvent(new CustomEvent('t3:change', { bubbles: true, detail: { button: button } }));
  }

  doc.addEventListener('click', function (e) {
    var t = e.target;
    if (!(t instanceof Element)) return;

    var pop = t.closest('[data-t3-popover]');
    if (pop) {
      var panel = doc.getElementById(pop.getAttribute('data-t3-popover'));
      var open = pop.getAttribute('aria-expanded') !== 'true';
      closePopovers(pop);
      if (panel) panel.hidden = !open;
      pop.setAttribute('aria-expanded', open ? 'true' : 'false');
      return;
    }
    if (!t.closest('.t3-popover')) closePopovers();

    if (t.closest('[data-t3-theme-toggle]')) { setTheme(theme() === 'dark' ? 'light' : 'dark'); return; }

    if (t.closest('[data-t3-sidebar-toggle]')) {
      if (isDesktop()) {
        var collapsed = root.getAttribute('data-t3-sidebar') === 'collapsed';
        if (collapsed) root.removeAttribute('data-t3-sidebar'); else root.setAttribute('data-t3-sidebar', 'collapsed');
        try { localStorage.setItem(SIDEBAR_KEY, collapsed ? 'open' : 'collapsed'); } catch (err) { /* not saved */ }
      } else {
        var app = doc.querySelector('.t3-app');
        if (app) app.classList.toggle('is-nav-open');
      }
      syncButtons();
      return;
    }
    if (t.closest('[data-t3-sidebar-close]')) { closeNav(); return; }

    var group = t.closest('.t3-nav__toggle');
    if (group) {
      setGroup(group, group.getAttribute('aria-expanded') !== 'true');
      return;
    }

    var pressed = t.closest('[data-t3-pressed-group] [aria-pressed]');
    if (pressed) { press(pressed); return; }

    var clear = t.closest('[data-t3-clear]');
    if (clear) { clearList(clear.closest('[data-t3-list]')); return; }
    var unpick = t.closest('[data-t3-bulk-clear]');
    if (unpick) {
      var list = unpick.closest('[data-t3-list]');
      list.querySelectorAll('[data-t3-check]').forEach(function (c) { c.checked = false; });
      syncChecks(list);
      return;
    }

    var opener = t.closest('[data-t3-open]');
    if (opener) {
      var dialog = doc.getElementById(opener.getAttribute('data-t3-open'));
      if (dialog && dialog.showModal && !dialog.open) { e.preventDefault(); dialog.showModal(); }
      return;
    }
    if (t.closest('[data-t3-close]')) { var shut = t.closest('dialog'); if (shut) shut.close(); return; }

    var eye = t.closest('[data-t3-reveal]');
    if (eye) {
      var secret = doc.getElementById(eye.getAttribute('data-t3-reveal')), visible = secret.type === 'password';
      secret.type = visible ? 'text' : 'password';
      eye.setAttribute('aria-pressed', visible ? 'true' : 'false');
      eye.querySelector('use').setAttribute('href', '#t3-i-' + (visible ? 'eye-off' : 'eye'));
      return;
    }

    var jump = t.closest('[data-t3-goto]');
    if (jump) { e.preventDefault(); goTo(doc.getElementById(jump.getAttribute('data-t3-goto'))); return; }
    if (t.closest('[data-t3-print]')) { window.print(); return; }
    if (t.closest('[data-t3-back]')) {
      if (window.history.length > 1 && doc.referrer) { e.preventDefault(); window.history.back(); }
      return;
    }

    var demo = t.closest('[data-t3-demo]');
    if (demo) {
      e.preventDefault();
      toast(demo.getAttribute('data-t3-demo') || 'ตัวอย่างหน้าตาเท่านั้น ยังไม่ได้เชื่อมกับระบบจริง');
    }
  });
  doc.addEventListener('t3:change', function (e) { var list = e.target.closest('[data-t3-list]'); if (list) filterList(list); });
  doc.addEventListener('input', function (e) {
    var t = e.target, list = t.closest('[data-t3-list]');
    if (list && t.hasAttribute('data-t3-q')) filterList(list);
    if (t.hasAttribute('data-t3-counter')) countText(t);
    if (t.form && t.form.hasAttribute('data-t3-checked')) validate(t.form, t);
  });
  doc.addEventListener('change', function (e) {
    var t = e.target, list = t.closest('[data-t3-list]');
    if (list && t.hasAttribute('data-t3-match')) filterList(list);
    if (list && t.hasAttribute('data-t3-check-all')) {
      list.querySelectorAll('[data-t3-row]:not([hidden]) [data-t3-check]').forEach(function (c) { c.checked = t.checked; });
      syncChecks(list);
    }
    if (list && t.hasAttribute('data-t3-check')) syncChecks(list);
    if (t.hasAttribute('data-t3-files')) listFiles(t);
    if (t.form && t.form.hasAttribute('data-t3-checked')) validate(t.form, t);
  });
  doc.addEventListener('submit', function (e) { if (e.target.hasAttribute('data-t3-validate')) submitForm(e.target, e); });
  doc.addEventListener('reset', function (e) {
    setTimeout(function () {
      e.target.removeAttribute('data-t3-checked');
      e.target.querySelectorAll('[aria-invalid]').forEach(function (c) { c.removeAttribute('aria-invalid'); });
      e.target.querySelectorAll('.t3-err').forEach(function (n) { n.hidden = true; });
      e.target.querySelectorAll('[data-t3-combo]').forEach(function (c) { if (c.t3combo) c.t3combo.sync(); });
      e.target.querySelectorAll('[data-t3-counter]').forEach(countText);
      e.target.querySelectorAll('[data-t3-files]').forEach(listFiles);
    }, 0);
  });
  ['dragenter', 'dragover', 'dragleave', 'drop'].forEach(function (name) {
    doc.addEventListener(name, function (e) {
      var box = e.target.closest && e.target.closest('.t3-drop');
      if (box) box.classList.toggle('is-over', name === 'dragenter' || name === 'dragover');
    });
  });

  doc.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      var opener = doc.querySelector('[data-t3-popover][aria-expanded="true"]');
      closePopovers();
      closeNav();
      if (opener) opener.focus();
      return;
    }
    var typing = /^(INPUT|TEXTAREA|SELECT)$/.test((e.target && e.target.tagName) || '') || (e.target && e.target.isContentEditable);
    if (((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') || (e.key === '/' && !typing)) {
      var input = doc.querySelector('.t3-search input');
      if (input && input.offsetParent !== null) { e.preventDefault(); input.focus(); input.select(); }
    }
  });

  /* ---- 6. Clock ---- */
  function tick() {
    var now = new Date(), text = String(now.getHours()).padStart(2, '0') + ':' + String(now.getMinutes()).padStart(2, '0');
    doc.querySelectorAll('[data-t3-clock]').forEach(function (el) { if (el.textContent !== text) el.textContent = text; });
  }

  /* ---- 7. Lists: search, filters, selection ---- */
  function filterList(box) {
    var q = box.querySelector('[data-t3-q]'), text = q ? q.value.trim().toLowerCase() : '', need = [], shown = 0;
    box.querySelectorAll('[data-t3-filter][aria-pressed="true"]').forEach(function (b) { if (b.getAttribute('data-t3-filter')) need.push(b.getAttribute('data-t3-filter')); });
    box.querySelectorAll('[data-t3-match]').forEach(function (m) { if (m.value) need.push(m.value); });
    box.querySelectorAll('[data-t3-row]').forEach(function (row) {
      var words = ' ' + row.getAttribute('data-t3-row') + ' ';
      var fits = need.every(function (w) { return words.indexOf(' ' + w + ' ') > -1; }) &&
        (!text || row.textContent.replace(/\s+/g, ' ').toLowerCase().indexOf(text) > -1);
      row.hidden = !fits;
      if (fits) { shown++; return; }
      var tick = row.querySelector('[data-t3-check]');
      if (tick) tick.checked = false;                       // a hidden row never stays selected
    });
    box.querySelectorAll('[data-t3-shown]').forEach(function (o) { o.textContent = shown; });
    box.querySelectorAll('[data-t3-clear]').forEach(function (b) { b.hidden = !text && !need.length; });
    var empty = box.querySelector('[data-t3-empty]');
    if (empty) empty.hidden = shown > 0;
    syncChecks(box);
    return shown;
  }
  function clearList(box) {
    var all = box.querySelector('[data-t3-filter=""]');
    box.querySelectorAll('[data-t3-q],[data-t3-match]').forEach(function (c) { c.value = ''; if (c.t3combo) c.t3combo.sync(); });
    if (all) press(all); else filterList(box);
  }
  function syncChecks(box) {
    var ticks = box.querySelectorAll('[data-t3-row]:not([hidden]) [data-t3-check]'), all = box.querySelector('[data-t3-check-all]'), bar = box.querySelector('[data-t3-bulk]');
    var on = [].filter.call(ticks, function (c) { return c.checked; }).length;
    if (all) { all.checked = on > 0 && on === ticks.length; all.indeterminate = on > 0 && on < ticks.length; }
    if (bar) { bar.hidden = !on; bar.querySelector('[data-t3-bulk-count]').textContent = on; }
  }
  function listFromAddress(box) {
    var p = new URLSearchParams(window.location.search), q = box.querySelector('[data-t3-q]'), status = p.get('status');
    if (q && p.get('q')) { q.value = p.get('q'); filterList(box); }
    if (status) box.querySelectorAll('[data-t3-filter]').forEach(function (b) { if (b.getAttribute('data-t3-filter') === status) press(b); });
  }

  /* ---- 8. Forms ---- */
  function fieldOf(c) { return c.closest('.t3-field') || c.parentNode; }
  function shownControl(c) { return c.t3combo ? c.t3combo.input : c; }
  function labelText(field) {
    var label = field.querySelector('.t3-label');
    if (!label) return '';
    label = label.cloneNode(true);
    label.querySelectorAll('.t3-req,.t3-opt').forEach(function (x) { x.remove(); });
    return label.textContent.trim();
  }
  function problem(c, form) {
    var pick = c.tagName === 'SELECT' || c.type === 'radio' || c.type === 'checkbox';
    var empty = c.type === 'radio' ? !form.querySelector('input[name="' + c.name + '"]:checked') : c.type === 'checkbox' ? !c.checked : !c.value.trim();
    if (empty) return c.required ? c.getAttribute('data-t3-msg') || (pick ? 'กรุณาเลือก' : 'กรุณากรอก') + labelText(fieldOf(c)) : '';
    var real = !c.closest('[data-t3-date]') || parseDate(c.value);     // 31/02/2568 has the right pattern, but is no date
    return c.checkValidity() && real ? '' : c.getAttribute('data-t3-msg-format') || 'รูปแบบ' + labelText(fieldOf(c)) + 'ไม่ถูกต้อง';
  }
  function setProblem(field, controls, message) {
    var note = field.querySelector('.t3-err');
    if (!note && message) {
      note = doc.createElement('p');
      note.className = 't3-err';
      note.id = 't3-err-' + (++seq);
      field.appendChild(note);
    }
    if (note) { note.textContent = message; note.hidden = !message; }
    controls.map(shownControl).concat(controls).forEach(function (c) {
      if (!message) { c.removeAttribute('aria-invalid'); return; }
      c.setAttribute('aria-invalid', 'true');
      var about = (c.getAttribute('aria-describedby') || '').split(' ').filter(Boolean);
      if (about.indexOf(note.id) < 0) c.setAttribute('aria-describedby', about.concat(note.id).join(' '));
    });
  }
  // Checks the whole form, or only the field of one control. Returns [{ control, message }].
  function validate(form, only) {
    var seen = {}, found = [];
    form.querySelectorAll('[required],[pattern],input[type="email"],[data-t3-date] > input').forEach(function (c) {
      var key = c.name || c.id, field = fieldOf(c);
      if (c.disabled || seen[key] || (only && field !== fieldOf(only))) return;
      seen[key] = true;
      var controls = c.type === 'radio' ? [].slice.call(form.querySelectorAll('input[name="' + c.name + '"]')) : [c];
      var message = problem(c, form);
      setProblem(field, controls, message);
      if (message) found.push({ control: controls[0], message: message });
    });
    return found;
  }
  function goTo(c) {
    if (!c) return;
    c = shownControl(c);
    c.focus({ preventScroll: true });
    c.scrollIntoView({ block: 'center' });
  }
  function submitForm(form, e) {
    var found = validate(form), summary = form.querySelector('[data-t3-summary]');
    form.setAttribute('data-t3-checked', '');               // from now on fields are checked while typing
    if (found.length) {
      e.preventDefault();
      if (!summary) { goTo(found[0].control); return; }
      summary.innerHTML = '<svg class="t3-ic" aria-hidden="true"><use href="#t3-i-circle-alert"></use></svg><div><b>กรุณาแก้ ' + found.length + ' จุด</b><ul>' +
        found.map(function (f) {
          if (!f.control.id) f.control.id = 't3-c-' + (++seq);
          return '<li><a href="#' + esc(f.control.id) + '" data-t3-goto="' + esc(f.control.id) + '">' + esc(f.message) + '</a></li>';
        }).join('') + '</ul></div>';
      summary.hidden = false;
      summary.tabIndex = -1;
      summary.focus({ preventScroll: true });
      summary.scrollIntoView({ block: 'center' });
      return;
    }
    if (summary) summary.hidden = true;
    // Demo only: a real form has method="post" + action and none of these three attributes.
    var ok = form.getAttribute('data-t3-ok'), next = form.getAttribute('data-t3-next'), dialog = form.closest('dialog');
    if (!ok && !next) return;
    e.preventDefault();
    if (dialog) dialog.close();
    if (form.hasAttribute('data-t3-reset')) form.reset();
    if (ok) toast(ok);
    if (next) {
      if (e.submitter) e.submitter.setAttribute('aria-busy', 'true');
      setTimeout(function () { window.location.href = next; }, 700);
    }
  }
  function countText(c) {
    var out = fieldOf(c).querySelector('.t3-count');
    if (out) out.textContent = c.value.length + ' / ' + c.maxLength;
  }
  function listFiles(input) {
    var out = fieldOf(input).querySelector('.t3-files');
    if (!out) return;
    out.innerHTML = [].map.call(input.files || [], function (f) {
      var size = f.size > 1048576 ? (f.size / 1048576).toFixed(1) + ' MB' : Math.max(1, Math.round(f.size / 1024)) + ' KB';
      return '<li><svg class="t3-ic" aria-hidden="true"><use href="#t3-i-image"></use></svg><span class="t3-files__name">' + esc(f.name) + '</span><span class="t3-files__size">' + size + '</span></li>';
    }).join('');
  }
  function fire(c, name) { c.dispatchEvent(new Event(name, { bubbles: true })); }

  /* ---- 9. Date field: Buddhist-era calendar ---- */
  var MONTHS = ['มกราคม', 'กุมภาพันธ์', 'มีนาคม', 'เมษายน', 'พฤษภาคม', 'มิถุนายน', 'กรกฎาคม', 'สิงหาคม', 'กันยายน', 'ตุลาคม', 'พฤศจิกายน', 'ธันวาคม'];
  function two(n) { return String(n).padStart(2, '0'); }
  function formatDate(d) { return two(d.getDate()) + '/' + two(d.getMonth() + 1) + '/' + (d.getFullYear() + 543); }
  function parseDate(text) {
    var m = /^(\d{1,2})\/(\d{1,2})\/(\d{4})$/.exec(String(text).trim());
    if (!m) return null;
    var d = new Date(+m[3] > 2400 ? m[3] - 543 : +m[3], m[2] - 1, +m[1]);
    return d.getDate() === +m[1] && d.getMonth() === m[2] - 1 ? d : null;
  }
  function addDays(d, n) { return new Date(d.getFullYear(), d.getMonth(), d.getDate() + n); }
  function addMonths(d, n) {
    var last = new Date(d.getFullYear(), d.getMonth() + n + 1, 0);
    return new Date(last.getFullYear(), last.getMonth(), Math.min(d.getDate(), last.getDate()));
  }
  function dateField(box) {
    var input = box.querySelector('input'), button = box.querySelector('button');
    if (!input || !button || box.t3cal) return;
    var given = box.getAttribute('data-t3-date'), today = given ? new Date(given + 'T00:00:00') : new Date(), day;
    var cal = box.t3cal = doc.createElement('div');
    cal.className = 't3-cal';
    cal.hidden = true;
    cal.setAttribute('role', 'dialog');
    cal.setAttribute('aria-label', 'เลือกวันที่');
    box.appendChild(cal);
    button.setAttribute('aria-haspopup', 'dialog');
    button.setAttribute('aria-expanded', 'false');

    function draw(focusOn) {
      var picked = parseDate(input.value), first = new Date(day.getFullYear(), day.getMonth(), 1), from = addDays(first, -first.getDay());
      var html = '<div class="t3-cal__head"><button type="button" class="t3-cal__nav" data-move="-1" aria-label="เดือนก่อนหน้า"><svg class="t3-ic" aria-hidden="true"><use href="#t3-i-chevron-left"></use></svg></button>' +
        '<span class="t3-cal__title" aria-live="polite">' + MONTHS[day.getMonth()] + ' ' + (day.getFullYear() + 543) + '</span>' +
        '<button type="button" class="t3-cal__nav" data-move="1" aria-label="เดือนถัดไป"><svg class="t3-ic" aria-hidden="true"><use href="#t3-i-chevron-right"></use></svg></button></div><div class="t3-cal__grid">';
      ['อา', 'จ', 'อ', 'พ', 'พฤ', 'ศ', 'ส'].forEach(function (n) { html += '<span class="t3-cal__dow" aria-hidden="true">' + n + '</span>'; });
      for (var i = 0; i < 42; i++) {
        var d = addDays(from, i), is = function (o) { return !!o && d.toDateString() === o.toDateString(); };
        html += '<button type="button" class="t3-cal__day' + (d.getMonth() !== day.getMonth() ? ' is-other' : '') + (is(today) ? ' is-today' : '') + '" data-day="' + formatDate(d) +
          '" aria-pressed="' + is(picked) + '" tabindex="' + (is(day) ? 0 : -1) + '" aria-label="' + d.getDate() + ' ' + MONTHS[d.getMonth()] + ' ' + (d.getFullYear() + 543) + '">' + d.getDate() + '</button>';
      }
      cal.innerHTML = html + '</div><div class="t3-cal__foot"><button type="button" class="t3-btn t3-btn--ghost t3-btn--sm" data-day="">ล้าง</button><button type="button" class="t3-btn t3-btn--soft t3-btn--sm" data-day="' + formatDate(today) + '">วันนี้</button></div>';
      cal.querySelector(focusOn || '.t3-cal__day[tabindex="0"]').focus();
    }
    function show() { day = parseDate(input.value) || today; cal.hidden = false; button.setAttribute('aria-expanded', 'true'); draw(); cal.scrollIntoView({ block: 'nearest' }); }
    function hide() { cal.hidden = true; button.setAttribute('aria-expanded', 'false'); }

    button.addEventListener('click', function () { if (cal.hidden) show(); else hide(); });
    cal.addEventListener('click', function (e) {
      var b = e.target.closest('button');
      if (!b) return;
      if (b.hasAttribute('data-move')) { day = addMonths(day, +b.getAttribute('data-move')); draw('[data-move="' + b.getAttribute('data-move') + '"]'); return; }
      input.value = b.getAttribute('data-day');
      hide();
      input.focus();
      fire(input, 'input');
      fire(input, 'change');
    });
    cal.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); hide(); button.focus(); return; }
      if (!e.target.classList.contains('t3-cal__day')) return;
      var step = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 }[e.key], month = { PageUp: -1, PageDown: 1 }[e.key];
      if (!step && !month) return;
      e.preventDefault();
      day = step ? addDays(day, step) : addMonths(day, month);
      draw();
    });
    // composedPath: the calendar redraws itself, so the clicked button may be gone from the page by now
    doc.addEventListener('click', function (e) { if (!cal.hidden && e.composedPath().indexOf(box) < 0) hide(); });
  }

  /* ---- 10. Searchable select ---- */
  function comboField(select) {
    if (select.t3combo) return;
    var id = select.id || (select.id = 't3-combo-' + (++seq)), blank = select.options[0] && select.options[0].value === '' ? select.options[0].text : 'พิมพ์เพื่อค้นหา';
    var box = doc.createElement('div'), label = doc.querySelector('label[for="' + id + '"]'), shown = [], active = -1;
    box.className = 't3-combo';
    select.parentNode.insertBefore(box, select);
    box.appendChild(select);
    select.classList.add('t3-combo__native');
    select.tabIndex = -1;
    select.setAttribute('aria-hidden', 'true');
    box.insertAdjacentHTML('beforeend', '<input type="text" class="t3-input" id="' + id + '-box" role="combobox" aria-autocomplete="list" aria-expanded="false" aria-controls="' + id + '-list" autocomplete="off" placeholder="' + esc(blank) + '">' +
      '<button type="button" class="t3-inset__btn" tabindex="-1" aria-label="แสดงตัวเลือก"><svg class="t3-ic" aria-hidden="true"><use href="#t3-i-chevron-down"></use></svg></button>' +
      '<ul class="t3-combo__list" id="' + id + '-list" role="listbox" hidden></ul>');
    var input = box.querySelector('input'), button = box.querySelector('button'), list = box.querySelector('ul');
    if (label) { label.htmlFor = input.id; if (!label.id) label.id = id + '-label'; list.setAttribute('aria-labelledby', label.id); }
    else { input.setAttribute('aria-label', select.getAttribute('aria-label') || blank); list.setAttribute('aria-label', select.getAttribute('aria-label') || blank); }
    if (select.getAttribute('aria-describedby')) input.setAttribute('aria-describedby', select.getAttribute('aria-describedby'));

    function sync() { input.value = select.value === '' ? '' : select.options[select.selectedIndex].text; }
    function mark(i) {
      active = i;
      [].forEach.call(list.children, function (li, k) { li.classList.toggle('is-active', k === i); });
      if (i < 0) { input.removeAttribute('aria-activedescendant'); return; }
      input.setAttribute('aria-activedescendant', id + '-' + i);
      list.children[i].scrollIntoView({ block: 'nearest' });
    }
    function open(text) {
      var q = text.trim().toLowerCase();
      shown = [].filter.call(select.options, function (o) { return (o.value !== '' || !select.required) && o.text.toLowerCase().indexOf(q) > -1; });
      list.innerHTML = shown.map(function (o, i) {
        var at = q ? o.text.toLowerCase().indexOf(q) : -1;
        var name = at < 0 ? esc(o.text) : esc(o.text.slice(0, at)) + '<mark>' + esc(o.text.slice(at, at + q.length)) + '</mark>' + esc(o.text.slice(at + q.length));
        return '<li role="option" id="' + id + '-' + i + '" aria-selected="' + o.selected + '">' + name + '</li>';
      }).join('') || '<li class="t3-combo__none">ไม่พบ “' + esc(text.trim()) + '”</li>';
      if (list.hidden) { list.hidden = false; list.scrollIntoView({ block: 'nearest' }); }
      input.setAttribute('aria-expanded', 'true');
      mark(shown.length ? Math.max(0, q ? 0 : shown.indexOf(select.options[select.selectedIndex])) : -1);
    }
    function close() { list.hidden = true; input.setAttribute('aria-expanded', 'false'); mark(-1); }
    function choose(value) {
      var before = select.value;
      select.value = value;
      sync();
      close();
      if (select.value !== before) fire(select, 'change');
    }

    input.addEventListener('input', function (e) { e.stopPropagation(); open(input.value); });
    input.addEventListener('click', function () { if (list.hidden) open(''); });
    input.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault();
        if (list.hidden) open('');
        else if (shown.length) mark(Math.min(shown.length - 1, Math.max(0, active + (e.key === 'ArrowDown' ? 1 : -1))));
      } else if (e.key === 'Enter' && !list.hidden) {
        e.preventDefault();
        if (active > -1) choose(shown[active].value);
      } else if (e.key === 'Escape' && !list.hidden) {
        e.preventDefault();
        e.stopPropagation();
        close();
        sync();
      }
    });
    input.addEventListener('blur', function () {
      if (list.hidden && input.value.trim()) { sync(); return; }
      var text = input.value.trim().toLowerCase(), exact = [].filter.call(select.options, function (o) { return o.text.toLowerCase() === text; })[0];
      if (!text) choose(''); else if (exact) choose(exact.value); else { close(); sync(); }
    });
    button.addEventListener('mousedown', function (e) { e.preventDefault(); });
    button.addEventListener('click', function () { if (list.hidden) { input.focus(); open(''); } else close(); });
    list.addEventListener('mousedown', function (e) { e.preventDefault(); });   // keeps the focus in the box
    list.addEventListener('click', function (e) { var li = e.target.closest('[role="option"]'); if (li) choose(shown[[].indexOf.call(list.children, li)].value); });
    select.t3combo = { input: input, sync: sync };
    sync();
  }

  /* ---- 11. A4 paper, name of the starter page ---- */
  function fitPaper() {
    doc.querySelectorAll('[data-t3-fit]').forEach(function (sheet) {
      sheet.style.zoom = '';
      var room = sheet.parentNode.clientWidth - 24;
      if (room > 0 && sheet.offsetWidth > room) sheet.style.zoom = (room / sheet.offsetWidth).toFixed(3);
    });
  }
  // Demo only: starter.html?menu=assets shows the name of the menu item (or link) that has this address.
  function nameStarter() {
    var spots = doc.querySelectorAll('[data-t3-page-name]'), key = new URLSearchParams(window.location.search).get('menu');
    if (!spots.length || !/^[a-z-]+$/.test(key || '')) return;
    var link = doc.querySelector('.t3-app a[href="starter.html?menu=' + key + '"]');
    if (!link) return;
    var name = link.getAttribute('data-t3-page') || (link.querySelector('.t3-nav__label') || link).textContent.trim();
    spots.forEach(function (el) { el.textContent = name; });
    doc.title = name + ' | SMMS แจ้งซ่อม';
    if (link.closest('.t3-nav')) link.setAttribute('aria-current', 'page');
  }

  /* ---- 12. Init ---- */
  var areaObserver = null;
  function refresh(scope) {
    var s = scope || doc;
    s.querySelectorAll('[data-t3-spark]').forEach(renderSpark);
    s.querySelectorAll('[data-t3-donut]').forEach(renderDonut);
    s.querySelectorAll('[data-t3-area]').forEach(function (el) {
      renderArea(el);
      if (areaObserver && !el.hasAttribute('data-t3-observed')) { el.setAttribute('data-t3-observed', ''); areaObserver.observe(el); }
    });
    s.querySelectorAll('[data-t3-date]').forEach(dateField);
    s.querySelectorAll('select[data-t3-combo]').forEach(comboField);
    s.querySelectorAll('[data-t3-counter]').forEach(countText);
    fitPaper();
    syncButtons();
  }
  function init() {
    injectSprite();
    if ('ResizeObserver' in window) {
      var widths = new WeakMap();
      areaObserver = new ResizeObserver(function (entries) {
        entries.forEach(function (en) {
          var w = Math.round(en.contentRect.width);
          if (widths.get(en.target) === w) return;
          widths.set(en.target, w);
          renderArea(en.target);
        });
      });
    }
    nameStarter();
    doc.querySelectorAll('.t3-nav__sub [aria-current="page"]').forEach(function (a) {
      setGroup(doc.querySelector('[aria-controls="' + a.closest('.t3-nav__sub').id + '"]'), true);
    });
    refresh(doc);
    doc.querySelectorAll('[data-t3-list]').forEach(listFromAddress);
    tick();
    setInterval(tick, 15000);
    window.addEventListener('resize', function () { if (isDesktop()) closeNav(); fitPaper(); });
  }
  if (doc.readyState === 'loading') doc.addEventListener('DOMContentLoaded', init);
  else init();

  window.T3 = {
    version: '1.0.0', icons: ICONS, theme: theme, setTheme: setTheme, toast: toast, refresh: refresh,
    filter: filterList, validate: validate, date: { format: formatDate, parse: parseDate }
  };
})();
