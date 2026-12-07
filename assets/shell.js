/*
  Shared chrome + UI helpers for the University Workspace demo.
  Load order at the END of <body>: assets/data.js, assets/shell.js, then the screen script.
  The shell wraps the body content into the app frame, so screen files only contain their own content.
  Contract for screen authors: AGENT-GUIDE.md. Live examples: kit.html.
*/
(function () {
  'use strict';
  var D = window.DEMO;
  var body = document.body;
  function qs(name) { return new URLSearchParams(location.search).get(name); }

  // =====================================================================
  // Icons: Lucide-style inline SVG. <span data-icon="plus"></span> or UI.icon('plus')
  // =====================================================================
  var ICONS = {
    home: '<path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"/><path d="M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
    'list-checks': '<path d="m3 17 2 2 4-4"/><path d="m3 7 2 2 4-4"/><path d="M13 6h8"/><path d="M13 12h8"/><path d="M13 18h8"/>',
    calendar: '<path d="M8 2v4"/><path d="M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18"/>',
    'calendar-days': '<path d="M8 2v4"/><path d="M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18"/><path d="M8 14h.01"/><path d="M12 14h.01"/><path d="M16 14h.01"/><path d="M8 18h.01"/><path d="M12 18h.01"/><path d="M16 18h.01"/>',
    'calendar-clock': '<path d="M21 7.5V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h3.5"/><path d="M16 2v4"/><path d="M8 2v4"/><path d="M3 10h5"/><path d="M17.5 17.5 16 16.3V14"/><circle cx="16" cy="16" r="6"/>',
    'badge-check': '<path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z"/><path d="m9 12 2 2 4-4"/>',
    building: '<rect width="16" height="20" x="4" y="2" rx="2"/><path d="M9 22v-4h6v4"/><path d="M8 6h.01"/><path d="M16 6h.01"/><path d="M12 6h.01"/><path d="M12 10h.01"/><path d="M12 14h.01"/><path d="M16 10h.01"/><path d="M16 14h.01"/><path d="M8 10h.01"/><path d="M8 14h.01"/>',
    'file-text': '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/>',
    'map-pin': '<path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/>',
    truck: '<path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2"/><path d="M15 18H9"/><path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14"/><circle cx="17" cy="18" r="2"/><circle cx="7" cy="18" r="2"/>',
    'shopping-cart': '<circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/>',
    wallet: '<path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1"/><path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4"/>',
    'bar-chart': '<path d="M3 3v16a2 2 0 0 0 2 2h16"/><path d="M18 17V9"/><path d="M13 17V5"/><path d="M8 17v-3"/>',
    'layout-template': '<rect width="18" height="7" x="3" y="3" rx="1"/><rect width="9" height="7" x="3" y="14" rx="1"/><rect width="5" height="7" x="16" y="14" rx="1"/>',
    sparkles: '<path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"/><path d="M20 3v4"/><path d="M22 5h-4"/>',
    settings: '<path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/>',
    users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
    package: '<path d="M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z"/><path d="M12 22V12"/><path d="m3.3 7 7.703 4.734a2 2 0 0 0 1.994 0L20.7 7"/><path d="m7.5 4.27 9 5.15"/>',
    history: '<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/><path d="M12 7v5l4 2"/>',
    search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
    bell: '<path d="M10.268 21a2 2 0 0 0 3.464 0"/><path d="M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326"/>',
    'chevron-down': '<path d="m6 9 6 6 6-6"/>',
    'chevron-left': '<path d="m15 18-6-6 6-6"/>',
    'chevron-right': '<path d="m9 18 6-6-6-6"/>',
    plus: '<path d="M5 12h14"/><path d="M12 5v14"/>',
    x: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    'alert-triangle': '<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4"/><path d="M12 17h.01"/>',
    info: '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>',
    lock: '<rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
    refresh: '<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/>',
    'rotate-ccw': '<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>',
    filter: '<path d="M22 3H2l8 9.46V19l4 2v-8.54z"/>',
    more: '<circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/>',
    'external-link': '<path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>',
    upload: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m17 8-5-5-5 5"/><path d="M12 3v12"/>',
    download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5"/><path d="M12 15V3"/>',
    eye: '<path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"/><circle cx="12" cy="12" r="3"/>',
    clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
    user: '<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
    'log-out': '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="m16 17 5-5-5-5"/><path d="M21 12H9"/>',
    'arrow-right': '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
    'arrow-left': '<path d="m12 19-7-7 7-7"/><path d="M19 12H5"/>',
    trophy: '<path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/>',
    share: '<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.59 13.51 6.83 3.98"/><path d="m15.41 6.51-6.82 3.98"/>',
    note: '<path d="M16 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V8Z"/><path d="M15 3v4a2 2 0 0 0 2 2h4"/>',
    'circle-check': '<circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/>',
    'circle-x': '<circle cx="12" cy="12" r="10"/><path d="m15 9-6 6"/><path d="m9 9 6 6"/>',
    'circle-dashed': '<path d="M10.1 2.182a10 10 0 0 1 3.8 0"/><path d="M13.9 21.818a10 10 0 0 1-3.8 0"/><path d="M17.609 3.721a10 10 0 0 1 2.69 2.7"/><path d="M2.182 13.9a10 10 0 0 1 0-3.8"/><path d="M20.279 17.609a10 10 0 0 1-2.7 2.69"/><path d="M21.818 10.1a10 10 0 0 1 0 3.8"/><path d="M3.721 6.391a10 10 0 0 1 2.7-2.69"/><path d="M6.391 20.279a10 10 0 0 1-2.69-2.7"/>',
    hourglass: '<path d="M5 22h14"/><path d="M5 2h14"/><path d="M17 22v-4.172a2 2 0 0 0-.586-1.414L12 12l-4.414 4.414A2 2 0 0 0 7 17.828V22"/><path d="M7 2v4.172a2 2 0 0 0 .586 1.414L12 12l4.414-4.414A2 2 0 0 0 17 6.172V2"/>',
    pencil: '<path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"/><path d="m15 5 4 4"/>',
    trash: '<path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/>',
    send: '<path d="M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z"/><path d="m21.854 2.147-10.94 10.939"/>',
    globe: '<circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/>',
    flag: '<path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><path d="M4 22v-7"/>',
    copy: '<rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>',
    link: '<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',
    folder: '<path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"/>',
    layout: '<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M3 9h18"/><path d="M9 21V9"/>',
    door: '<path d="M18 20V6a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v14"/><path d="M2 20h20"/><path d="M14 12v.01"/>',
    grid: '<rect width="7" height="7" x="3" y="3" rx="1"/><rect width="7" height="7" x="14" y="3" rx="1"/><rect width="7" height="7" x="14" y="14" rx="1"/><rect width="7" height="7" x="3" y="14" rx="1"/>',
    'graduation-cap': '<path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z"/><path d="M22 10v6"/><path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5"/>',
    banknote: '<rect width="20" height="12" x="2" y="6" rx="2"/><circle cx="12" cy="12" r="2"/><path d="M6 12h.01M18 12h.01"/>',
    message: '<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/>',
    book: '<path d="M12 7v14"/><path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"/>',
    shield: '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/>',
    moon: '<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>',
    'git-commit': '<circle cx="12" cy="12" r="3"/><path d="M3 12h6"/><path d="M15 12h6"/>',
    'wifi-off': '<path d="M12 20h.01"/><path d="M8.5 16.429a5 5 0 0 1 7 0"/><path d="M5 12.859a10 10 0 0 1 5.17-2.69"/><path d="M19 12.859a10 10 0 0 0-2.007-1.523"/><path d="M2 8.82a15 15 0 0 1 4.177-2.643"/><path d="M22 8.82a15 15 0 0 0-11.288-3.764"/><path d="m2 2 20 20"/>',
    inbox: '<path d="M22 12h-6l-2 3h-4l-2-3H2"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/>'
  };
  function icon(name, cls) {
    return '<svg class="icon' + (cls ? ' ' + cls : '') + '" viewBox="0 0 24 24" aria-hidden="true" focusable="false">' + (ICONS[name] || ICONS.info) + '</svg>';
  }

  // =====================================================================
  // SCREENS registry: single source for sidebar, demo bar and index.html.
  // nav = sidebar item that is active on this screen. roles = who may enter (absent = everyone).
  // layout: workspace (default) | event (Event sub-shell) | bare (no workspace shell) | wizard
  // =====================================================================
  var ALL = null;
  var SCREENS = [
    { id: 's01', file: 's01-overview.html', title: 'Tổng quan', p: 'P0', section: 'Trang chủ', nav: 's01' },
    { id: 's02', file: 's02-my-work.html', title: 'Việc của tôi', p: 'P0', section: 'Trang chủ', nav: 's02' },
    { id: 's03', file: 's03-calendar.html', title: 'Lịch workspace', p: 'P0', section: 'Trang chủ', nav: 's03' },
    { id: 's04', file: 's04-approvals.html', title: 'Phê duyệt', p: 'P0', section: 'Trang chủ', nav: 's04' },
    { id: 's05', file: 's05-units.html', title: 'Danh sách đơn vị', p: 'P0', section: 'Đơn vị', nav: 's05' },
    { id: 's06', file: 's06-unit-detail.html', title: 'Hồ sơ đơn vị', p: 'P0', section: 'Đơn vị', nav: 's05' },
    { id: 's07', file: 's07-requests.html', title: 'Danh sách yêu cầu', p: 'P0', section: 'Đơn vị', nav: 's07' },
    { id: 's08', file: 's08-request-form.html', title: 'Tạo và sửa yêu cầu', p: 'P0', section: 'Đơn vị', nav: 's07', roles: ['requester', 'eventowner', 'coordinator'] },
    { id: 's09', file: 's09-request-detail.html', title: 'Chi tiết yêu cầu', p: 'P0', section: 'Đơn vị', nav: 's07' },
    { id: 's10', file: 's10-events.html', title: 'Danh sách Event', p: 'P0', section: 'Sự kiện', nav: 's10' },
    { id: 's11', file: 's11-event-overview.html', title: 'Chi tiết Event', p: 'P0', section: 'Sự kiện', nav: 's10', layout: 'event', tab: 'overview' },
    { id: 's12', file: 's12-event-tasks.html', title: 'Task và Milestone', p: 'P0', section: 'Sự kiện', nav: 's10', layout: 'event', tab: 'tasks' },
    { id: 's13', file: 's13-event-schedule.html', title: 'Lịch trong Event', p: 'P0', section: 'Sự kiện', nav: 's10', layout: 'event', tab: 'schedule' },
    { id: 's14', file: 's14-event-budget.html', title: 'Ngân sách Event', p: 'P0', section: 'Sự kiện', nav: 's10', layout: 'event', tab: 'budget' },
    { id: 's15', file: 's15-event-files.html', title: 'Files', p: 'P0', section: 'Sự kiện', nav: 's10', layout: 'event', tab: 'files' },
    { id: 's16', file: 's16-event-notes.html', title: 'Notes', p: 'P0', section: 'Sự kiện', nav: 's10', layout: 'event', tab: 'notes' },
    { id: 's17', file: 's17-event-members.html', title: 'Thành viên Event', p: 'P0', section: 'Sự kiện', nav: 's10', layout: 'event', tab: 'members' },
    { id: 's18', file: 's18-event-landing.html', title: 'Landing Page', p: 'P0', section: 'Sự kiện', nav: 's10', layout: 'event', tab: 'landing' },
    { id: 's19', file: 's19-event-closing.html', title: 'Đóng sự kiện', p: 'P0', section: 'Sự kiện', nav: 's10', layout: 'event', tab: 'closing' },
    { id: 's20', file: 's20-fund.html', title: 'Quỹ workspace', p: 'P0', section: 'Ngân sách', nav: 's20', roles: ['finance', 'admin', 'orgowner'] },
    { id: 's21', file: 's21-members.html', title: 'Thành viên workspace', p: 'P0', section: 'Cài đặt', nav: 's21', roles: ['admin', 'orgowner'] },
    { id: 's22', file: 's22-settings.html', title: 'Thiết lập workspace', p: 'P0', section: 'Cài đặt', nav: 's22', roles: ['admin', 'orgowner'] },
    { id: 's23', file: 's23-audit.html', title: 'Audit', p: 'P0', section: 'Cài đặt', nav: 's23', roles: ['orgowner', 'admin', 'finance', 'coordinator'] },
    { id: 's24', file: 's24-plan.html', title: 'Gói Planz', p: 'P0', section: 'Cài đặt', nav: 's24', roles: ['orgowner', 'admin'] },
    { id: 's25', file: 's25-venues.html', title: 'Phòng và sân', p: 'P1', section: 'Cơ sở', nav: 's25' },
    { id: 's26', file: 's26-bookings.html', title: 'Lịch đặt chỗ', p: 'P1', section: 'Cơ sở', nav: 's26', tab: 'venue' },
    { id: 's27', file: 's27-vendors.html', title: 'Nhà cung cấp', p: 'P1', section: 'Cung ứng', nav: 's27', roles: ['coordinator', 'facilities', 'finance', 'admin', 'eventowner', 'member'] },
    { id: 's28', file: 's28-purchases.html', title: 'Đề nghị mua', p: 'P1', section: 'Cung ứng', nav: 's28', roles: ['eventowner', 'member', 'requester', 'finance', 'coordinator', 'admin'] },
    { id: 's28e', file: 's28-event-purchases.html', title: 'Đề nghị mua trong Event', p: 'P1', section: 'Cung ứng', nav: 's10', layout: 'event', tab: 'purchases' },
    { id: 's29', file: 's29-event-league.html', title: 'League trong Event', p: 'P1', section: 'Sự kiện', nav: 's10', layout: 'event', tab: 'league' },
    { id: 's30', file: 's30-league-detail.html', title: 'Chi tiết giải', p: 'P1', section: 'Sự kiện', nav: 's10', layout: 'event', tab: 'league' },
    { id: 's31', file: 's31-reports.html', title: 'Báo cáo', p: 'P1', section: 'Hỗ trợ', nav: 's31', roles: ['orgowner', 'admin', 'coordinator', 'finance'] },
    { id: 's32', file: 's32-templates.html', title: 'Mẫu checklist', p: 'P1', section: 'Hỗ trợ', nav: 's32', roles: ['admin', 'coordinator', 'orgowner'] },
    { id: 's33', file: 's33-event-ai-proposal.html', title: 'AI Ideate và Proposal', p: 'P1', section: 'Hỗ trợ', nav: 's10', layout: 'event', tab: 'ai' },
    { id: 's34', file: 's34-ai-assistant.html', title: 'AI Assistant, Helper, tri thức', p: 'P1', section: 'Hỗ trợ', nav: 's34' },
    { id: 's35s', file: 's35-guest-share.html', title: 'Chia sẻ cho khách', p: 'P2', section: 'Chia sẻ', nav: 's10', layout: 'event', tab: 'share' },
    { id: 's35g', file: 's35-guest-view.html', title: 'Trang của khách', p: 'P2', section: 'Chia sẻ', layout: 'bare' },
    { id: 's36', file: 's36-setup-wizard.html', title: 'Wizard khai trương', p: 'P2', section: 'Cài đặt', layout: 'wizard', roles: ['orgowner', 'admin'] }
  ];
  function screen(id) { for (var i = 0; i < SCREENS.length; i++) if (SCREENS[i].id === id) return SCREENS[i]; return null; }
  function canEnter(sc, role) { return !sc || !sc.roles || sc.roles.indexOf(role || D.currentRole()) !== -1; }

  // Sidebar IA (PRD §3). Items point at SCREENS ids.
  var NAV = [
    { label: 'Trang chủ', items: [['s01', 'Tổng quan', 'home'], ['s02', 'Việc của tôi', 'list-checks'], ['s03', 'Lịch', 'calendar'], ['s04', 'Phê duyệt', 'badge-check']] },
    { label: 'Đơn vị', items: [['s05', 'Đơn vị', 'building'], ['s07', 'Yêu cầu', 'file-text']] },
    { label: 'Sự kiện', items: [['s10', 'Events', 'calendar-days']] },
    { label: 'Cơ sở', items: [['s25', 'Phòng và sân', 'map-pin'], ['s26', 'Lịch đặt', 'calendar-clock']] },
    { label: 'Cung ứng', items: [['s27', 'Nhà cung cấp', 'truck'], ['s28', 'Đề nghị mua', 'shopping-cart']] },
    { label: 'Ngân sách', items: [['s20', 'Quỹ workspace', 'wallet']] },
    { label: 'Hỗ trợ', items: [['s31', 'Báo cáo', 'bar-chart'], ['s32', 'Mẫu', 'layout-template'], ['s34', 'AI và tri thức', 'sparkles']] },
    { label: 'Cài đặt', items: [['s22', 'Workspace', 'settings'], ['s21', 'Thành viên', 'users'], ['s24', 'Gói Planz', 'package'], ['s23', 'Audit', 'history']] }
  ];

  // Event tabs (S11). visible(ev, role, member) decides; P1/P2 tags come from SCREENS.
  var EVENT_TABS = [
    { tab: 'overview', id: 's11', label: 'Tổng quan' },
    { tab: 'tasks', id: 's12', label: 'Việc' },
    { tab: 'schedule', id: 's13', label: 'Lịch' },
    { tab: 'budget', id: 's14', label: 'Ngân sách', visible: function (ev, r) { return D.canSeeEventMoney(ev.id, r); } },   // S14: hidden without Finance view/manage
    { tab: 'files', id: 's15', label: 'Tệp' },
    { tab: 'notes', id: 's16', label: 'Ghi chú' },
    { tab: 'members', id: 's17', label: 'Thành viên' },
    { tab: 'landing', id: 's18', label: 'Landing', visible: function (ev, r, m) { return isWsLead(r) || (m && m.perms.landing !== 'none'); } },
    { tab: 'closing', id: 's19', label: 'Đóng' },
    { tab: 'venue', id: 's26', label: 'Chỗ' },
    { tab: 'purchases', id: 's28e', label: 'Đề nghị mua' },
    { tab: 'league', id: 's29', label: 'Giải đấu', visible: function (ev, r, m) { return ev.modules.league && (isWsLead(r) || (m && m.perms.league !== 'none')); } },
    { tab: 'ai', id: 's33', label: 'AI' },
    { tab: 'share', id: 's35s', label: 'Chia sẻ', visible: function (ev, r, m) { return isWsLead(r) || (m && m.role === 'owner'); } }
  ];
  function isWsLead(r) { return r === 'admin' || r === 'coordinator' || r === 'orgowner'; }

  // =====================================================================
  // Small utils
  // =====================================================================
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function el(html) { var t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstElementChild; }
  function norm(s) { return String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd'); }
  var esc = D.escapeHtml;

  // =====================================================================
  // Role
  // =====================================================================
  // ?role=finance in a link switches role (used by index.html deep links); otherwise the stored choice.
  var role = D.byId(D.roles, qs('role')) ? qs('role') : localStorage.getItem('demo.role');
  if (qs('role')) localStorage.setItem('demo.role', role);
  if (!D.byId(D.roles, role)) role = 'coordinator';
  body.dataset.role = role;

  function applyRoleVisibility(root) {
    var r = body.dataset.role;
    $$('[data-roles]', root).forEach(function (n) { n.classList.toggle('is-role-hidden', n.dataset.roles.split(/\s+/).indexOf(r) === -1); });
    $$('[data-hide-roles]', root).forEach(function (n) { n.classList.toggle('is-role-hidden', n.dataset.hideRoles.split(/\s+/).indexOf(r) !== -1); });
  }
  function hydrateIcons(root) {
    $$('[data-icon]', root).forEach(function (n) { if (!n.firstElementChild) n.innerHTML = icon(n.dataset.icon, n.dataset.iconClass); });
  }
  function refresh(root) { hydrateIcons(root || document); applyRoleVisibility(root || document); }

  var renderFns = [];
  function render(fn) { renderFns.push(fn); runRender(fn); }
  function runRender(fn) { try { fn(ctx()); } catch (e) { console.error(e); } refresh(); }
  function ctx() { return { role: body.dataset.role, user: D.currentUser(), event: currentEvent, screen: current }; }

  function setRole(r) {
    role = r; body.dataset.role = r; localStorage.setItem('demo.role', r);
    resolveEvent();
    renderChrome();
    applyAccessState();
    renderFns.forEach(runRender);
    document.dispatchEvent(new CustomEvent('demo:role', { detail: { role: r } }));
  }

  // =====================================================================
  // Screen states: data | loading | empty | forbidden | error
  // =====================================================================
  var STATES = [['data', 'Dữ liệu'], ['loading', 'Đang tải'], ['empty', 'Trống'], ['forbidden', 'Không đủ quyền'], ['error', 'Lỗi']];
  function skeletonHtml(kind) {
    var rows = '';
    if (kind === 'detail') {
      return '<div class="stack" aria-hidden="true"><div class="skeleton skeleton--title"></div><div class="grid grid--2">' +
        [1, 2, 3, 4, 5, 6].map(function () { return '<div class="stack stack--sm"><div class="skeleton skeleton--text" style="width:30%"></div><div class="skeleton skeleton--text" style="width:70%"></div></div>'; }).join('') +
        '</div><div class="skeleton" style="height:160px"></div></div>';
    }
    if (kind === 'cards') {
      return '<div class="stack" aria-hidden="true"><div class="grid grid--4">' + [1, 2, 3, 4].map(function () { return '<div class="card card--flat stack stack--sm"><div class="skeleton skeleton--text" style="width:50%"></div><div class="skeleton" style="height:28px;width:40%"></div></div>'; }).join('') +
        '</div><div class="skeleton-list">' + [1, 2, 3, 4].map(function () { return '<div class="skeleton skeleton--row"></div>'; }).join('') + '</div></div>';
    }
    for (var i = 0; i < 6; i++) rows += '<div class="skeleton skeleton--row" style="opacity:' + (1 - i * 0.12) + '"></div>';
    return '<div class="stack stack--sm" aria-hidden="true"><div class="row"><div class="skeleton" style="height:36px;width:120px;border-radius:999px"></div><div class="skeleton" style="height:36px;width:120px;border-radius:999px"></div><div class="skeleton ml-auto" style="height:40px;width:280px;border-radius:999px"></div></div><div class="skeleton-list">' + rows + '</div></div>';
  }
  function stateBlockHtml(kind) {
    var r = D.byId(D.roles, body.dataset.role);
    if (kind === 'loading') return null;
    if (kind === 'forbidden') {
      return '<div class="state-block" role="status"><div class="state-block__icon state-block__icon--muted">' + icon('lock') + '</div>' +
        '<p class="state-block__title">Bạn không có quyền xem nội dung này</p>' +
        '<p class="state-block__text">Vai trò hiện tại (' + esc(r.label) + ') không được cấp quyền cho màn này. Liên hệ Workspace Admin nếu bạn cần truy cập.</p>' +
        '<a class="btn btn--outline" href="s01-overview.html">' + icon('home') + 'Về Tổng quan</a></div>';
    }
    return '<div class="state-block" role="alert"><div class="state-block__icon state-block__icon--danger">' + icon('wifi-off') + '</div>' +
      '<p class="state-block__title">Không tải được dữ liệu</p><p class="state-block__text">Kết nối tới máy chủ bị gián đoạn. Dữ liệu đã lưu không bị ảnh hưởng.</p>' +
      '<button type="button" class="btn btn--outline" data-retry>' + icon('refresh') + 'Thử lại</button></div>';
  }
  function prepareStateRoots() {
    $$('[data-state-root]').forEach(function (root, idx) {
      var has = function (s) { return $$(':scope > [data-state-view="' + s + '"]', root).length > 0; };
      if (!has('loading')) root.appendChild(el('<div data-state-view="loading" aria-busy="true"><span class="sr-only">Đang tải</span>' + skeletonHtml(root.dataset.skeleton) + '</div>'));
      if (idx === 0) {
        ['forbidden', 'error'].forEach(function (s) { if (!has(s)) root.appendChild(el('<div data-state-view="' + s + '" data-auto>' + stateBlockHtml(s) + '</div>')); });
      }
    });
  }
  var currentState = 'data';
  function setState(s) {
    currentState = s; body.dataset.state = s;
    if (s === 'forbidden') $$('[data-state-view="forbidden"][data-auto]').forEach(function (v) { v.innerHTML = stateBlockHtml('forbidden'); refresh(v); });
    var roots = $$('[data-state-root]');
    roots.forEach(function (root, idx) {
      var views = $$(':scope > [data-state-view]', root);
      var target = s;
      if (!views.some(function (v) { return v.dataset.stateView === s; })) target = (s === 'forbidden' || s === 'error') ? null : 'data';
      root.hidden = idx > 0 && target === null;
      views.forEach(function (v) { v.hidden = v.dataset.stateView !== target; });
    });
    $$('.demobar__seg button').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.state === s)); });
    document.dispatchEvent(new CustomEvent('demo:state', { detail: { state: s } }));
  }
  function applyAccessState() {
    var allowed = canEnter(current) && (!eventLayout || !currentEvent || D.visibleEvents().indexOf(currentEvent) !== -1);
    setState(allowed ? (currentState === 'forbidden' ? 'data' : currentState) : 'forbidden');
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-retry]');
    if (!b) return;
    setState('loading');
    setTimeout(function () { setState('data'); toast('Đã tải lại dữ liệu', 'success'); }, 700);
  });

  // =====================================================================
  // Current screen + Event context
  // =====================================================================
  var current = screen(body.dataset.screen) || null;
  var layout = body.dataset.layout || (current && current.layout) || 'workspace';
  var eventLayout = layout === 'event' || !!qs('event');
  var currentEvent = null;
  function resolveEvent() {
    if (!eventLayout) return;
    var visible = D.visibleEvents();
    var explicit = D.event(qs('event') || '');
    var preferred = D.event(body.dataset.event || '') || D.events[0];
    currentEvent = explicit || (visible.indexOf(preferred) !== -1 ? preferred : (visible[0] || preferred));
  }
  resolveEvent();
  function eventHref(file, ev) { return file + '?event=' + encodeURIComponent((ev || currentEvent).id); }

  // =====================================================================
  // Chrome
  // =====================================================================
  var frame = {};
  function buildFrame() {
    var content = Array.prototype.filter.call(body.childNodes, function (n) { return !(n.nodeType === 1 && n.tagName === 'SCRIPT'); });
    if (layout === 'bare' || layout === 'wizard') {
      body.classList.add('layout-bare');
      var shellBare = el('<div class="app" style="display:block"><header class="bare-header"><img src="assets/logo.svg" alt="Planz"><div data-bare-right></div></header><main class="bare-main" id="main"></main></div>');
      content.forEach(function (n) { shellBare.querySelector('main').appendChild(n); });
      body.insertBefore(shellBare, body.firstChild);
      frame.main = shellBare.querySelector('main');
    } else {
      var app = el('<div class="app"><a href="#main" class="sr-only">Bỏ qua điều hướng</a><aside class="sidebar" aria-label="Điều hướng chính"><div class="sidebar__brand"><a href="s01-overview.html" aria-label="Planz, về Tổng quan"><img src="assets/logo.svg" alt="Planz"></a></div><nav class="sidebar__nav"></nav></aside>' +
        '<div class="main"><header class="topbar"><div class="topbar__inner"></div></header><main class="content" id="main" tabindex="-1"></main></div></div>');
      var main = app.querySelector('main');
      if (eventLayout) { main.appendChild(el('<div data-event-head></div>')); main.appendChild(el('<nav class="event-tabs" aria-label="Các mục của Event" data-event-tabs></nav>')); }
      content.forEach(function (n) { main.appendChild(n); });
      body.insertBefore(app, body.firstChild);
      frame.nav = app.querySelector('.sidebar__nav');
      frame.top = app.querySelector('.topbar__inner');
      frame.main = main;
    }
    body.appendChild(el('<div class="demobar" role="region" aria-label="Thanh điều khiển demo"></div>'));
    body.appendChild(el('<div class="toast-stack" aria-live="polite" aria-atomic="false"></div>'));
    frame.demobar = $('.demobar');
  }

  function renderSidebar() {
    if (!frame.nav) return;
    var r = body.dataset.role, activeNav = current ? current.nav : null;
    var approvals = D.approvalsFor(r).length;
    frame.nav.innerHTML = NAV.map(function (grp) {
      var items = grp.items.filter(function (it) { return canEnter(screen(it[0]), r); });
      if (!items.length) return '';
      return '<div class="nav-group"><p class="nav-group__label">' + grp.label + '</p>' + items.map(function (it) {
        var sc = screen(it[0]), active = activeNav === it[0];
        var extra = it[0] === 's04' && approvals ? '<span class="nav-item__count" aria-label="' + approvals + ' yêu cầu chờ bạn duyệt">' + approvals + '</span>' : '';
        if (sc.p !== 'P0') extra += '<span class="tag-p tag-p--' + sc.p + '">' + sc.p + '</span>';
        return '<a class="nav-item' + (active ? ' is-active' : '') + '" href="' + sc.file + '"' + (active ? ' aria-current="page"' : '') + '>' + icon(it[2]) + '<span class="nav-item__label">' + it[1] + '</span>' + extra + '</a>';
      }).join('') + '</div>';
    }).join('');
  }

  function renderTopbar() {
    if (!frame.top) return;
    var u = D.currentUser(), r = D.byId(D.roles, body.dataset.role);
    var unread = D.notifications.filter(function (n) { return n.unread; }).length;
    frame.top.innerHTML =
      '<div class="dropdown"><button type="button" class="ws-switch" data-dropdown-toggle aria-haspopup="menu" aria-expanded="false"><span class="ws-switch__logo">' + icon('graduation-cap') + '</span><span><span class="ws-switch__org">' + esc(D.org.name) + '</span><span class="ws-switch__name" style="display:block">' + esc(D.workspace.name) + '</span></span>' + icon('chevron-down', 'icon--sm') + '</button>' +
      '<div class="dropdown__menu dropdown__menu--left" role="menu" hidden><p class="dropdown__label">Workspace của ' + esc(D.org.name) + '</p>' +
      '<button class="dropdown__item is-selected" role="menuitem">' + icon('check') + esc(D.workspace.name) + '</button>' +
      D.otherWorkspaces.map(function (w) { return '<button class="dropdown__item" role="menuitem" data-toast="Bản demo chỉ có dữ liệu của workspace Sự kiện sinh viên">' + icon('graduation-cap') + esc(w.name) + '</button>'; }).join('') + '</div></div>' +
      '<div class="dropdown"><button type="button" class="pill" data-dropdown-toggle aria-haspopup="menu" aria-expanded="false">' + icon('calendar', 'icon--sm') + 'Năm học ' + esc(D.workspace.academicYear) + icon('chevron-down', 'icon--sm') + '</button>' +
      '<div class="dropdown__menu dropdown__menu--left" role="menu" hidden>' + D.academicYears.slice().reverse().map(function (y) {
        var cur = y.label === D.workspace.academicYear;
        return '<button class="dropdown__item' + (cur ? ' is-selected' : '') + '" role="menuitem"' + (cur ? '' : ' data-toast="Năm học ' + y.label + ' đã khóa sổ, chỉ xem được. Bản demo chưa có dữ liệu năm này."') + '>' + icon(cur ? 'check' : 'lock') + 'Năm học ' + y.label + (cur ? '' : ' (đã khóa)') + '</button>';
      }).join('') + '</div></div>' +
      '<div class="topbar__search dropdown" style="display:block"><label class="search search--block"><span class="sr-only">Tìm trong workspace</span>' + icon('search') + '<input type="search" placeholder="Tìm yêu cầu, Event, đơn vị" data-global-search autocomplete="off"></label><div class="dropdown__menu dropdown__menu--left" style="width:100%" data-search-results hidden></div></div>' +
      '<div class="topbar__actions">' +
      '<div class="dropdown"><button type="button" class="icon-btn" data-dropdown-toggle aria-haspopup="menu" aria-expanded="false" aria-label="Thông báo, ' + unread + ' chưa đọc">' + icon('bell') + (unread ? '<span class="icon-btn__dot">' + unread + '</span>' : '') + '</button>' +
      '<div class="dropdown__menu" style="width:340px" role="menu" hidden><p class="dropdown__label">Thông báo</p>' + D.notifications.map(function (n) {
        return '<a class="dropdown__item" role="menuitem" href="' + n.href + '" style="align-items:flex-start">' + icon(n.unread ? 'circle-dashed' : 'circle-check') + '<span><span style="display:block' + (n.unread ? ';font-weight:600' : '') + '">' + esc(n.text) + '</span><span class="text-xs muted">' + D.fmtDateTime(n.at) + '</span></span></a>';
      }).join('') + '</div></div>' +
      '<div class="dropdown"><button type="button" class="account-btn" data-dropdown-toggle aria-haspopup="menu" aria-expanded="false">' + D.avatar(u.id) + '<span><span class="account-btn__name" style="display:block">' + esc(u.name) + '</span><span class="account-btn__role">' + esc(r.label) + '</span></span>' + icon('chevron-down', 'icon--sm') + '</button>' +
      '<div class="dropdown__menu" role="menu" hidden><p class="dropdown__label">' + esc(u.email) + '</p>' +
      '<button class="dropdown__item" role="menuitem" data-toast="Trang hồ sơ không nằm trong bản demo">' + icon('user') + 'Hồ sơ cá nhân</button>' +
      '<button class="dropdown__item" role="menuitem" data-focus-role>' + icon('users') + 'Đổi vai trò (thanh demo)</button><div class="dropdown__sep"></div>' +
      '<button class="dropdown__item dropdown__item--danger" role="menuitem" data-toast="Bản demo không có đăng xuất">' + icon('log-out') + 'Đăng xuất</button></div></div></div>';
  }

  function renderEventChrome() {
    if (!eventLayout || !frame.main || !currentEvent) return;
    var ev = currentEvent, r = body.dataset.role, unit = D.unit(ev.unitId), rq = D.request(ev.requestId), owner = D.person(ev.ownerId);
    var m = D.eventMember(ev.id, D.currentUser().id);
    var money = D.canSeeEventMoney(ev.id);
    var fin = D.eventFinance(ev);
    $('[data-event-head]').innerHTML = '<div class="breadcrumb"><a href="s10-events.html">Events</a>' + icon('chevron-right') + '<span>' + esc(ev.code) + '</span></div>' +
      '<section class="event-head" aria-label="Thông tin Event"><div style="min-width:0"><h1 class="event-head__title">' + esc(ev.name) + D.badge('phase', ev.phase) + '</h1>' +
      '<div class="event-head__meta"><span>' + icon('calendar') + D.fmtRange(ev.start, ev.end) + '</span><span>' + icon('map-pin') + esc(ev.venue) + '</span>' +
      '<span>' + icon('building') + '<a class="link" href="s06-unit-detail.html?id=' + unit.id + '">' + esc(unit.name) + '</a></span>' +
      '<span>' + icon('user') + 'Owner: ' + (owner ? esc(owner.name) : '<span class="muted">Chưa có</span>') + '</span>' +
      '<span>' + icon('file-text') + 'Từ yêu cầu <a class="link" href="s09-request-detail.html?id=' + rq.id + '">' + esc(rq.code) + '</a></span></div></div>' +
      (money ? '<div class="event-head__budget"><p class="stat__label">Hạn mức' + (ev.fundSource === 'self' ? ' (tự túc)' : '') + '</p><p class="stat__value num">' + D.fmtMoney(fin.budget) + '</p><p class="stat__sub">Còn lại ' + D.fmtMoney(fin.available) + '</p></div>' : '') +
      '</section>';
    var tabs = EVENT_TABS.filter(function (t) { return !t.visible || t.visible(ev, r, m); });
    $('[data-event-tabs]').innerHTML = tabs.map(function (t) {
      var sc = screen(t.id), active = current && current.tab === t.tab;
      return '<a class="event-tab' + (active ? ' is-active' : '') + '" href="' + eventHref(sc.file) + '"' + (active ? ' aria-current="page"' : '') + '>' + t.label + (sc.p !== 'P0' ? '<span class="tag-p tag-p--' + sc.p + '">' + sc.p + '</span>' : '') + '</a>';
    }).join('');
  }

  function renderDemobar() {
    var idx = current ? SCREENS.indexOf(current) : -1;
    var prev = idx > 0 ? SCREENS[idx - 1] : null, next = idx >= 0 && idx < SCREENS.length - 1 ? SCREENS[idx + 1] : null;
    var link = function (sc, label, ic, right) {
      if (!sc) return '<span class="demobar__btn" aria-disabled="true">' + (right ? label + icon(ic, 'icon--sm') : icon(ic, 'icon--sm') + label) + '</span>';
      return '<a class="demobar__btn" href="' + sc.file + (currentEvent && sc.layout === 'event' ? '?event=' + currentEvent.id : '') + '" title="' + sc.id.toUpperCase() + ' · ' + esc(sc.title) + '">' + (right ? label + icon(ic, 'icon--sm') : icon(ic, 'icon--sm') + label) + '</a>';
    };
    frame.demobar.innerHTML =
      '<span class="demobar__tag">' + icon('info', 'icon--sm') + 'Dữ liệu mẫu</span>' +
      '<span class="demobar__screen">' + (current ? '<strong>' + current.id.replace(/[a-z]$/, '').toUpperCase() + '</strong><span title="' + esc(current.title) + '">' + esc(current.title) + '</span><span class="tag-p">' + current.p + '</span>' : '<strong>Demo</strong>') + '</span>' +
      '<span class="demobar__nav">' + link(prev, 'Trước', 'chevron-left') + link(next, 'Sau', 'chevron-right', true) + '<a class="demobar__btn" href="index.html">' + icon('grid', 'icon--sm') + 'Mục lục</a></span>' +
      '<span class="demobar__spacer"></span>' +
      '<label class="demobar__group"><span class="demobar__label">Xem với vai trò</span><select data-role-select>' + D.roles.map(function (x) { return '<option value="' + x.id + '"' + (x.id === body.dataset.role ? ' selected' : '') + '>' + x.label + ' (' + esc(D.person(x.userId).name) + ')</option>'; }).join('') + '</select></label>' +
      '<span class="demobar__group"><span class="demobar__label">Trạng thái</span><span class="demobar__seg" role="group" aria-label="Trạng thái màn">' + STATES.map(function (s) { return '<button type="button" data-state="' + s[0] + '" aria-pressed="' + (s[0] === currentState) + '">' + s[1] + '</button>'; }).join('') + '</span></span>' +
      '<button type="button" class="demobar__btn" data-demo-reset title="Xóa vai trò và các Event đã cấp trong phiên demo">' + icon('rotate-ccw', 'icon--sm') + 'Đặt lại</button>';
  }

  function renderChrome() { renderSidebar(); renderTopbar(); renderEventChrome(); renderDemobar(); refresh(); }

  // =====================================================================
  // UI helpers
  // =====================================================================
  var stack = [];  // open overlays
  var FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';
  function openModal(id) {
    var ov = typeof id === 'string' ? document.getElementById(id) : id;
    if (!ov) return;
    ov.hidden = false; ov._returnFocus = document.activeElement; stack.push(ov);
    refresh(ov);
    var first = $$(FOCUSABLE, ov).filter(function (n) { return n.offsetParent !== null && !n.classList.contains('modal__close'); })[0] || $$(FOCUSABLE, ov)[0];
    if (first) setTimeout(function () { first.focus(); }, 30);
  }
  function closeModal(id) {
    var ov = id ? (typeof id === 'string' ? document.getElementById(id) : id) : stack[stack.length - 1];
    if (!ov || ov.hidden) return;
    ov.hidden = true; stack = stack.filter(function (x) { return x !== ov; });
    if (ov._onClose) ov._onClose();
    if (ov._returnFocus && ov._returnFocus.focus) ov._returnFocus.focus();
  }
  function confirmDialog(o) {
    o = o || {};
    return new Promise(function (resolve) {
      var id = 'confirm-' + Date.now();
      var ov = el('<div class="overlay" id="' + id + '" role="dialog" aria-modal="true" aria-labelledby="' + id + '-t" hidden><div class="modal">' +
        '<div class="modal__head"><div class="row" style="align-items:flex-start;gap:14px"><span class="modal__icon' + (o.danger ? ' modal__icon--danger' : '') + '">' + icon(o.icon || (o.danger ? 'alert-triangle' : 'info')) + '</span><div><h2 class="modal__title" id="' + id + '-t">' + esc(o.title || 'Xác nhận') + '</h2>' + (o.body ? '<p class="modal__desc">' + o.body + '</p>' : '') + '</div></div>' +
        '<button type="button" class="modal__close" data-close-modal aria-label="Đóng">' + icon('x', 'icon--sm') + '</button></div>' +
        (o.requireReason ? '<div class="field"><label class="label" for="' + id + '-r">' + esc(o.reasonLabel || 'Lý do') + '<span class="req" aria-hidden="true">*</span></label><textarea class="textarea" id="' + id + '-r" placeholder="' + esc(o.reasonPlaceholder || 'Nhập lý do') + '" aria-describedby="' + id + '-e"></textarea><p class="error-text" id="' + id + '-e" role="alert" hidden>' + icon('alert-triangle') + 'Cần nhập lý do trước khi xác nhận.</p></div>' : '') +
        '<div class="modal__foot"><button type="button" class="btn btn--outline" data-close-modal>' + esc(o.cancelText || 'Hủy') + '</button><button type="button" class="btn' + (o.danger ? ' btn--danger' : '') + '" data-ok>' + esc(o.confirmText || 'Xác nhận') + '</button></div></div></div>');
      body.appendChild(ov);
      var done = false;
      ov._onClose = function () { if (!done) { done = true; resolve({ ok: false }); } setTimeout(function () { ov.remove(); }, 0); };
      ov.querySelector('[data-ok]').addEventListener('click', function () {
        var reason = '';
        if (o.requireReason) {
          var ta = ov.querySelector('textarea'); reason = ta.value.trim();
          if (!reason) { ov.querySelector('.error-text').hidden = false; ta.setAttribute('aria-invalid', 'true'); ta.closest('.field').classList.add('has-error'); ta.focus(); return; }
        }
        done = true; resolve({ ok: true, reason: reason }); closeModal(ov);
      });
      openModal(ov);
    });
  }
  function toast(msg, type) {
    var t = el('<div class="toast toast--' + (type || 'success') + '" role="status">' + icon({ error: 'circle-x', warning: 'alert-triangle', info: 'info' }[type] || 'circle-check') + '<span>' + esc(msg) + '</span></div>');
    $('.toast-stack').appendChild(t);
    setTimeout(function () { t.style.transition = 'opacity 200ms'; t.style.opacity = '0'; setTimeout(function () { t.remove(); }, 220); }, 3600);
  }
  // Disable a button and say why (tooltip on a focusable wrapper + optional hint element id).
  function setDisabled(btn, reason) {
    var wrap = btn.parentElement && btn.parentElement.classList.contains('disabled-wrap') ? btn.parentElement : null;
    if (reason) {
      if (!wrap) { wrap = document.createElement('span'); wrap.className = 'disabled-wrap'; btn.parentNode.insertBefore(wrap, btn); wrap.appendChild(btn); }
      btn.disabled = true; wrap.dataset.tooltip = reason; wrap.tabIndex = 0; wrap.setAttribute('aria-label', btn.textContent.trim() + ': ' + reason);
    } else {
      btn.disabled = false;
      if (wrap) { delete wrap.dataset.tooltip; wrap.removeAttribute('tabindex'); wrap.removeAttribute('aria-label'); }
    }
  }
  function setLoading(btn, on) { btn.classList.toggle('is-loading', !!on); btn.setAttribute('aria-busy', String(!!on)); }

  // ---- Table filter + search + pagination over DOM rows ----
  // scope: element containing [data-filter] controls, [data-search] input, a <table> with tbody rows, and [data-pagination].
  // Row attributes: data-f-<key>="token token" (space separated), optional data-search="text".
  // Pill groups: <div data-filter="status"><button class="pill" data-value="a,b">...</button></div> (one active).
  function bindTable(scope, opts) {
    scope = typeof scope === 'string' ? $(scope) : scope;
    opts = opts || {};
    var pageSize = opts.pageSize || 10, page = 1;
    var tbody = $('tbody', scope);
    function filters() {
      var out = {};
      $$('[data-filter]', scope).forEach(function (c) {
        var k = c.dataset.filter, v = '';
        if (c.tagName === 'SELECT') v = c.value;
        else if (c.type === 'checkbox') v = c.checked ? c.value : '';
        else { var a = $('.is-active', c); v = a ? a.dataset.value : ''; }
        if (v) out[k] = v.split(',');
      });
      return out;
    }
    function apply() {
      var f = filters(), q = norm(($('[data-search]', scope) || {}).value || '').trim();
      var rows = $$('tr[data-row]', tbody), matched = [];
      rows.forEach(function (tr) {
        var ok = Object.keys(f).every(function (k) {
          var tokens = (tr.getAttribute('data-f-' + k) || '').split(/\s+/);
          return f[k].some(function (v) { return tokens.indexOf(v) !== -1; });
        });
        if (ok && q) ok = norm(tr.dataset.search || tr.textContent).indexOf(q) !== -1;
        tr.hidden = true;
        if (ok) matched.push(tr);
      });
      var pages = Math.max(1, Math.ceil(matched.length / pageSize));
      if (page > pages) page = pages;
      matched.slice((page - 1) * pageSize, page * pageSize).forEach(function (tr) { tr.hidden = false; });
      var empty = $('tr.table-empty', tbody);
      if (!matched.length) {
        if (!empty) {
          var cols = ($('thead tr', scope) || { children: [1] }).children.length;
          empty = el('<table><tbody><tr class="table-empty"><td colspan="' + cols + '"></td></tr></tbody></table>').querySelector('tr');
          tbody.appendChild(empty);
        }
        empty.firstElementChild.innerHTML = rows.length ? 'Không có kết quả phù hợp với bộ lọc. <button type="button" class="link" style="border:0;background:none;padding:0" data-reset-filters>Xóa bộ lọc</button>' : esc(opts.emptyText || 'Chưa có dữ liệu.');
        empty.hidden = false;
      } else if (empty) empty.hidden = true;
      renderPager(matched.length, pages);
      if (opts.onChange) opts.onChange(matched);
    }
    function renderPager(total, pages) {
      var pg = $('[data-pagination]', scope);
      if (!pg) return;
      if (!total) { pg.innerHTML = ''; return; }
      var from = (page - 1) * pageSize + 1, to = Math.min(total, page * pageSize), btns = '';
      for (var i = 1; i <= pages; i++) btns += '<button type="button" class="page-btn' + (i === page ? ' is-active' : '') + '" data-page="' + i + '"' + (i === page ? ' aria-current="page"' : '') + ' aria-label="Trang ' + i + '">' + i + '</button>';
      pg.innerHTML = '<div class="pagination"><span>Hiển thị ' + from + '–' + to + ' trên ' + total + '</span><span class="pagination__pages"><button type="button" class="page-btn" data-page="' + (page - 1) + '"' + (page === 1 ? ' disabled' : '') + ' aria-label="Trang trước">' + icon('chevron-left', 'icon--sm') + '</button>' + btns + '<button type="button" class="page-btn" data-page="' + (page + 1) + '"' + (page === pages ? ' disabled' : '') + ' aria-label="Trang sau">' + icon('chevron-right', 'icon--sm') + '</button></span></div>';
    }
    scope.addEventListener('click', function (e) {
      var pill = e.target.closest('[data-filter] .pill');
      if (pill) { $$('.pill', pill.parentElement).forEach(function (p) { p.classList.toggle('is-active', p === pill); p.setAttribute('aria-pressed', String(p === pill)); }); page = 1; apply(); return; }
      var pb = e.target.closest('[data-page]');
      if (pb && !pb.disabled) { page = +pb.dataset.page; apply(); return; }
      if (e.target.closest('[data-reset-filters]')) { reset(); }
    });
    scope.addEventListener('change', function (e) { if (e.target.matches('[data-filter]')) { page = 1; apply(); } });
    scope.addEventListener('input', function (e) { if (e.target.matches('[data-search]')) { page = 1; apply(); } });
    function reset() {
      $$('[data-filter]', scope).forEach(function (c) {
        if (c.tagName === 'SELECT') c.selectedIndex = 0;
        else if (c.type === 'checkbox') c.checked = false;
        else { var d = $('[data-default]', c) || $('.pill', c); $$('.pill', c).forEach(function (p) { p.classList.toggle('is-active', p === d); p.setAttribute('aria-pressed', String(p === d)); }); }
      });
      var s = $('[data-search]', scope); if (s) s.value = '';
      page = 1; apply();
    }
    apply();
    return { refresh: apply, reset: reset, setPage: function (p) { page = p; apply(); } };
  }

  // Clickable rows: <tr data-href="...">. Ignores clicks on inner links/buttons. Keyboard: Enter.
  document.addEventListener('click', function (e) {
    var tr = e.target.closest('tr[data-href], [data-href].list__item, [data-href].card--link');
    if (tr && !e.target.closest('a, button, input, select, label')) location.href = tr.dataset.href;
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Enter' && e.target.matches && e.target.matches('tr[data-href]')) location.href = e.target.dataset.href;
  });

  // ---- Global delegates: modals, dropdowns, tabs, toasts, demo bar ----
  function closeDropdowns(except) {
    $$('.dropdown__menu:not([hidden])').forEach(function (m) {
      if (m.parentElement === except) return;
      m.hidden = true; var t = $('[data-dropdown-toggle]', m.parentElement); if (t) t.setAttribute('aria-expanded', 'false');
    });
  }
  document.addEventListener('click', function (e) {
    var t;
    if ((t = e.target.closest('[data-open-modal]'))) { e.preventDefault(); openModal(t.dataset.openModal); return; }
    if ((t = e.target.closest('[data-close-modal]'))) { closeModal(t.closest('.overlay')); return; }
    if (e.target.classList && e.target.classList.contains('overlay') && !e.target.hasAttribute('data-static')) { closeModal(e.target); return; }
    if ((t = e.target.closest('[data-dropdown-toggle]'))) {
      var dd = t.parentElement, menu = $('.dropdown__menu', dd), open = menu.hidden;
      closeDropdowns(dd); menu.hidden = !open; t.setAttribute('aria-expanded', String(open));
      if (open) { var f = $(FOCUSABLE, menu); if (f && e.detail === 0) f.focus(); }
      return;
    }
    if (!e.target.closest('.dropdown')) closeDropdowns();
    else if (e.target.closest('.dropdown__item')) closeDropdowns();
    if ((t = e.target.closest('[role="tab"]')) && t.closest('[data-tabs]')) {
      var list = t.closest('[data-tabs]');
      $$('[role="tab"]', list).forEach(function (x) {
        var on = x === t; x.setAttribute('aria-selected', String(on)); x.classList.toggle('is-active', on); x.tabIndex = on ? 0 : -1;
        var p = x.getAttribute('aria-controls') && document.getElementById(x.getAttribute('aria-controls')); if (p) p.hidden = !on;
      });
      list.dispatchEvent(new CustomEvent('tabchange', { bubbles: true, detail: { tab: t } }));
      return;
    }
    if ((t = e.target.closest('[data-toast]'))) { toast(t.dataset.toast, t.dataset.toastType || 'info'); }
    if ((t = e.target.closest('[data-state]')) && t.closest('.demobar')) { setState(t.dataset.state); return; }
    if (e.target.closest('[data-demo-reset]')) { localStorage.removeItem('demo.role'); sessionStorage.removeItem('demo.grants'); location.reload(); return; }
    if (e.target.closest('[data-focus-role]')) { var s = $('[data-role-select]'); if (s) s.focus(); }
  });
  document.addEventListener('change', function (e) { if (e.target.matches('[data-role-select]')) setRole(e.target.value); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      if (stack.length) { var top = stack[stack.length - 1]; if (!top.hasAttribute('data-static')) closeModal(top); return; }
      closeDropdowns();
    }
    if (e.key === 'Tab' && stack.length) {
      var ov = stack[stack.length - 1], f = $$(FOCUSABLE, ov).filter(function (n) { return n.offsetParent !== null; });
      if (!f.length) return;
      if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
    }
    if ((e.key === 'ArrowRight' || e.key === 'ArrowLeft') && e.target.getAttribute && e.target.getAttribute('role') === 'tab') {
      var tabs = $$('[role="tab"]', e.target.closest('[role="tablist"]')), i = tabs.indexOf(e.target);
      var n = tabs[(i + (e.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length]; n.focus(); n.click();
    }
  });

  // Global search in the top bar
  document.addEventListener('input', function (e) {
    if (!e.target.matches('[data-global-search]')) return;
    var box = $('[data-search-results]'), q = norm(e.target.value).trim();
    if (q.length < 2) { box.hidden = true; return; }
    var hits = [];
    D.visibleRequests().forEach(function (r) { if (norm(r.name + ' ' + r.code).indexOf(q) !== -1) hits.push(['file-text', r.name, r.code + ' · Yêu cầu', 's09-request-detail.html?id=' + r.id]); });
    D.visibleEvents().forEach(function (v) { if (norm(v.name + ' ' + v.code).indexOf(q) !== -1) hits.push(['calendar-days', v.name, v.code + ' · Event', 's11-event-overview.html?event=' + v.id]); });
    D.units.forEach(function (u) { if (norm(u.name).indexOf(q) !== -1) hits.push(['building', u.name, 'Đơn vị', 's06-unit-detail.html?id=' + u.id]); });
    box.innerHTML = hits.length ? hits.slice(0, 7).map(function (h) { return '<a class="dropdown__item" href="' + h[3] + '">' + icon(h[0]) + '<span><span style="display:block">' + esc(h[1]) + '</span><span class="text-xs muted">' + esc(h[2]) + '</span></span></a>'; }).join('') : '<p class="dropdown__label" style="padding:10px">Không tìm thấy kết quả trong phạm vi bạn được xem.</p>';
    box.hidden = false;
  });

  // =====================================================================
  // Boot
  // =====================================================================
  window.UI = {
    icon: icon, ICONS: ICONS, SCREENS: SCREENS, NAV: NAV, EVENT_TABS: EVENT_TABS, screen: screen, canEnter: canEnter,
    qs: qs, $: $, $$: $$, el: el, norm: norm,
    render: render, refresh: refresh, renderChrome: renderChrome,
    // prepareStates: call after injecting new [data-state-root] markup
    prepareStates: function () { prepareStateRoots(); setState(currentState); },
    setRole: setRole, setState: setState, getState: function () { return currentState; },
    openModal: openModal, closeModal: closeModal, confirm: confirmDialog, toast: toast, setDisabled: setDisabled, setLoading: setLoading,
    bindTable: bindTable, eventHref: eventHref,
    get event() { return currentEvent; }
  };
  if (current && document.title.indexOf('Planz') === -1) document.title = current.title + ' · Planz University Workspace';
  buildFrame();
  prepareStateRoots();
  renderChrome();
  setState('data');
  applyAccessState();
})();
