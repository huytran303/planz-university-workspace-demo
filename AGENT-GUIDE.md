# Agent guide: University Workspace demo

Static clickable prototype. Plain HTML + `assets/app.css` + `assets/data.js` + `assets/shell.js`. No build, no CDN, no `fetch`, no ES modules: every page must open by double-click (`file://`). Code in English, UI copy in Vietnamese (sentence case). Reference screens to copy from: `s07-requests.html` (list), `s09-request-detail.html` (detail + actions), `s01-overview.html` (dashboard). Every component with copyable markup: `kit.html`.

## Page skeleton

```html
<!DOCTYPE html>
<html lang="vi">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Tên màn · Planz University Workspace</title>
  <link rel="stylesheet" href="assets/app.css">
</head>
<body data-screen="s10">
  <div class="page" data-state-root data-skeleton="table">
    <div class="page-header">
      <div class="page-header__main">
        <span class="page-header__icon" data-icon="calendar-days"></span>
        <div><h1 class="page-title">Danh sách Event</h1><p class="page-subtitle">…</p></div>
      </div>
      <div class="page-header__actions"><!-- buttons --></div>
    </div>
    <div data-state-view="data">…</div>
    <div data-state-view="empty"><div class="state-block">…one primary action…</div></div>
  </div>
  <script src="assets/data.js"></script>
  <script src="assets/shell.js"></script>
  <script>
    (function () {
      UI.render(function (ctx) { /* ctx.role, ctx.user, ctx.event; re-runs on role change */ });
    })();
  </script>
</body>
</html>
```

The shell wraps your body content into sidebar + top bar + content, adds the Event header/tabs, the demo bar and the toast stack. Write only your screen's content. Do not add your own sidebar, header or demo controls.

## Body attributes

| Attribute | Meaning |
|---|---|
| `data-screen="s14"` | Registry id (see `UI.SCREENS` in shell.js). Sets active sidebar item, title, demo bar, prev/next, Event tab, access check. Ids: `s01`…`s36`, plus `s28e` (Event purchases), `s35s` (share mgmt), `s35g` (guest view). |
| `data-event="ev-01"` | Event screens only: default Event. `?event=ev-02` in the URL overrides it. If the role cannot see the default, the shell picks the first visible Event; an explicit `?event=` the role cannot see shows "Không đủ quyền". Read it via `UI.event`. |
| `data-layout="bare"` | No sidebar/top bar (guest view S35, index). `wizard` for S36. Event screens get `layout: 'event'` from the registry automatically. |

Detail pages read `UI.qs('id')` and fall back to a sensible record. Any link may carry `?role=finance` to switch role (used by index.html).

## Roles and visibility

Role ids: `orgowner admin coordinator advisor requester eventowner member finance facilities approver`. Persisted in `localStorage`, mirrored on `body[data-role]`, current person = `DEMO.currentUser()`.

- `data-roles="admin coordinator"`: element shown only for those roles.
- `data-hide-roles="member"`: element hidden for those roles.
- Logic in JS: `DEMO.can('money.view')`, `DEMO.canSeeEventMoney(eventId)`, `DEMO.canDecideGate(rq, gate)`, `DEMO.requestBudgetVisible(rq)`, `DEMO.visibleRequests()`, `DEMO.visibleEvents()`, `DEMO.eventMember(eventId, personId).perms`. Capability table: `DEMO.caps` in data.js.
- Who may enter a screen = `roles` in the registry; otherwise the shell forces the forbidden state and hides the sidebar item. Need a different rule? Edit the registry entry, do not hand-roll a check.
- Hide money completely (no blurred numbers) for roles without Finance rights; show `<span class="lock-text"><span data-icon="lock"></span>Không hiển thị</span>` where a column must stay.
- Re-render in `UI.render(fn)`; never cache role-dependent HTML outside it.

## Screen states (demo bar: Dữ liệu / Đang tải / Trống / Không đủ quyền / Lỗi)

Wrap content in `[data-state-root]`; write only `data-state-view="data"` and `"empty"`. The shell generates `loading` (skeleton by `data-skeleton="table|cards|detail"`, never a fake 0), `forbidden` (screen title stays visible) and `error` (retry button). `.page-header__actions` hides automatically in loading/forbidden/error. Several roots per page are fine; forbidden/error render in the first one. If the role genuinely has no rows, call `UI.setState('empty')` (see S07). Injected a new root after load? Call `UI.prepareStates()`.

## Component classes (see kit.html)

- Layout: `.page`, `.page-header(__main|__icon|__actions)`, `.page-title`, `.page-subtitle`, `.breadcrumb`, `.section-title`, `.grid .grid--2/3/4`, `.grid--main-side` (content + 360px aside), `.stack(--sm)`, `.row(--between|--wrap)`, `.toolbar(__filters)`.
- Buttons: `.btn` (primary green), `--secondary --outline --ghost --peach --danger --danger-outline`, sizes `--sm --lg --icon --block`, `.is-loading` (`UI.setLoading`). Disabled buttons must say why: `UI.setDisabled(btn, 'lý do')` + a visible `.hint` line.
- Status: always `DEMO.badge(kind, key)`; kinds: request, gate, phase, expense, task, unit, invite, landing, booking, purchase, activeFlag, league, knowledge, share, workspace, plan, payment, closing. Tone classes `.badge--neutral info pending success danger warning accent live muted stale`, size `--sm`. Also `.chip`, `.code`, `.tag-p`.
- Cards: `.card(--flat|--box|--link)`, `.card__head/__title/__subtitle`, `.stat` (+`__icon--green/yellow/violet/blue`, `__label __value __value--money __sub`).
- Table: `.table-wrap > table.table`, `th.col-title/.col-num/.col-unit`, `td.num`, `.cell-title .cell-sub`, `tr.is-clickable[data-href][tabindex=0]`, `tr.is-muted`, `.table-foot`, `[data-pagination]`.
- Filters: `.pill` (`.is-active`), `select.pill`, `.pill-check`, `.search`.
- Tabs: `.tabs[role=tablist][data-tabs] > .tab[role=tab][aria-controls]` (+ `.tab__count`). Event tabs are drawn by the shell.
- Forms: `.form .form-grid .span-2 .field .label .req .hint .error-text .input .select .textarea .input-affix .segmented .choice .choice-list .switch .form-actions`; error = `.field.has-error` + `aria-invalid` + `.error-text[role=alert]`.
- Content: `.dl(--2col)`, `.alert(--info|--success|--warning|--danger)` with `.alert__title/.alert__actions`, `.list > .list__item`, `.timeline > .timeline__item--success|pending|danger|muted|warning`, `.stepper`, `.progress(--green|--danger) > .progress__bar`, `.avatar(--sm|--lg)`, `.avatar-stack`, `.person`, `.skeleton`, `.state-block`, `.empty-inline`.
- Overlays: `.overlay[hidden] > .modal(--lg)` or `.overlay.overlay--drawer > .drawer`; `.dropdown > [data-dropdown-toggle] + .dropdown__menu[hidden]`; tooltip `[data-tooltip="…"]`.
- Demo-only switches (fake server conditions): `.demo-sim`. Never style product UI like this.
- Icons: `<span data-icon="name"></span>` or `UI.icon(name)`; names in `UI.ICONS`. No emoji. Add a missing Lucide icon to `ICONS` in shell.js (path data only).

## UI helpers (`window.UI`)

`render(fn)`, `refresh(root)` (hydrate icons + role visibility after you inject HTML outside render), `renderChrome()` (after data changes that affect sidebar counts/Event header), `setState(s)`, `getState()`, `openModal(id)`, `closeModal(id?)`, `confirm({title, body, danger, requireReason, reasonLabel, reasonPlaceholder, confirmText, cancelText, icon}) → Promise<{ok, reason}>`, `toast(msg, 'success'|'info'|'warning'|'error')`, `setDisabled(btn, reason|null)`, `setLoading(btn, on)`, `bindTable(scope, {pageSize, emptyText, onChange}) → {refresh, reset, setPage}`, `qs(name)`, `$`, `$$`, `el(html)`, `norm(text)` (accent-insensitive), `eventHref(file)`, `event`, `SCREENS`, `screen(id)`, `canEnter(screen, role)`.
Declarative: `[data-open-modal="id"]`, `[data-close-modal]`, `[data-toast="msg"][data-toast-type]`, `tr[data-href]`. Esc closes the top overlay, focus is trapped in modals, arrow keys move between tabs.

`bindTable` contract: rows `tr[data-row]` with `data-f-<key>="token token"` and optional `data-search`; controls inside the scope: pill group `[data-filter=key] > .pill[data-value="a,b"]` (empty value = all, `data-default` = reset target), `select[data-filter]`, `input[type=checkbox][data-filter][value]`, `input[data-search]`; pager in `[data-pagination]`. Re-render rows then call `.refresh()` or `.reset()`.

## DEMO data (`window.DEMO`)

Collections: `workspace, org, plan, academicYears, roles, people (p01…p14), pendingInvites, units (u01…u08; u06 no Advisor, u08 Inactive), requests (rq-01…rq-15), events (ev-01…ev-08), eventMembers, milestones, tasks, fund {adjustments, allocationChanges}, expenses, venues, bookings, vendors, purchases, files, notes, landingVersions, leagues, templates, aiProposals, knowledgeDocs, shares, notifications, audit, auditActions`, maps `status`, `labels` (unitType, gate, gateApprover, audience, fundSource, venueType, venueKind, eventRole, permLevel, eventModules).
Lookups: `person(id) unit(id) request(id) event(id) byId(list, id)`. Format: `fmtMoney(n)` → `1.250.000 ₫`, `fmtDate(iso)` → `dd/MM/yyyy` (`null` → "Chưa có ngày"), `fmtDateTime`, `fmtRange(a, b)`, `daysFromToday(iso)`, `escapeHtml`, `avatar(id, size)`, `personChip(id)`. Today = `DEMO.TODAY` (2026-12-07).
Rules: `fundSummary()` {granted, allocated, spent, remaining} (FR-25), `eventFinance(ev)` {budget, expense, available, draft, draftCount} (Available = allocation − recorded expenses), `planSummary()`, `liveGates(rq)` (newest row per gate; older `stale` rows are history), `pendingGates(rq)`, `requiredGateKeys(rq)`, `approvalsFor(role)`, `grantEvent(rqId, ownerId, amount, templateId)` (idempotent; persists in sessionStorage for the tab).
Never hardcode a total in HTML; compute it. Mutate the in-memory objects for in-page actions and push an `audit` row for actions FR-06 lists.

## Do / don't

- Do follow the screen spec exactly: fields, columns, filters, actions, rules, role visibility. Items labelled "Đề xuất"/"Cần xác minh" need no label on screen.
- Do make every spec'd interaction respond: modal opens, validation shows inline, status changes, toast confirms.
- Do give every input a `<label>`, every icon-only button an `aria-label`, every clickable row `tabindex="0"`.
- Do keep constants/helpers outside render functions; keep one IIFE per page.
- Don't invent colors, fonts, shadows or radii; use the CSS variables and classes. Page-specific CSS goes in a small `<style>` in the page, only for layout.
- Don't use emoji, gradients for decoration, `fetch`, modules, external URLs, or real university/person names.
- Don't change `assets/*` signatures other agents rely on. Need a new shared class or helper? Add it, keep it backward compatible, and mention it in your report.
- Don't approve, grant, publish or record expenses on S01 or from AI screens (spec forbids it).
