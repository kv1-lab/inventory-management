# Project notes: inventory-management

Factory Inventory Management System - Vue 3 + Vite (port 3000), FastAPI (port 8001). The repo is **public**.

## Rules from CLAUDE.md
- Any creation or significant change to a `.vue` file **must be delegated to the `vue-expert` agent** (`.claude/agents/vue-expert.md`). If the agent type is not registered in the session, spawn a general-purpose agent and tell it to read and follow `vue-expert.md`.
- No emojis in the UI. Slate design system: #0f172a (text), #64748b (muted), #e2e8f0 (border); status green/blue/yellow/red. Charts are custom SVG.
- The existing components use the Options API with `setup()` (see `App.vue`); match the style of the file you edit.

## Files
- Router: `client/src/main.js` - routes `/`, `/inventory`, `/orders`, `/spending`, `/demand`, `/reports`. (`views/Backlog.vue` exists but is unrouted - leave it.)
- Shell + **all global styles** (unscoped): `client/src/App.vue` - `.top-nav`, `.nav-*`, `.main-content`, `.page-header`, `.stats-grid`, `.stat-card`, `.card`, tables, `.badge.*`, `.loading`, `.error`.
- Utilities to move into the top bar unchanged: `components/LanguageSwitcher.vue`, `components/ProfileMenu.vue` (emits `show-profile-details`, `show-tasks`).
- Sub-bar: `components/FilterBar.vue` - **`position: sticky; top: 70px`** is tied to the old nav height; change to `var(--topbar-height)`.
- i18n: `composables/useI18n.js` with `locales/en.js` and `locales/ja.js`. Nav keys: `nav.overview`, `nav.inventory`, `nav.orders`, `nav.finance` (route `/spending`), `nav.demandForecast`, `nav.companyName`, `nav.subtitle`. **"Reports" is hard-coded** - add `nav.reports` to both locales.
- Shared-state pattern to copy for `useSidebar`: `composables/useFilters.js` (module-level refs).

## Applied on 2026-12-10 (branch new_features)
The redesign has been applied once: dark sidebar, flat bordered cards, comfortable density. The shell lives in `App.vue`, plus `components/AppSidebar.vue`, `composables/useSidebar.js` and `navigation.js` (nav items shared by the sidebar and the topbar title). Dashboard grids use container queries on `.dashboard`. Known pre-existing issues that are not caused by the redesign:
- `/api/tasks` returns 404 (console errors).
- The body text of `Reports.vue` is hard-coded in English.
- The Demand view shows "++50.0%".
- "1 items" is not pluralised.

## Verify
- Servers: `./scripts/start.sh` or `uv run python main.py` (server/) and `npm run dev` (client/).
- Backend tests: `cd tests && uv run --project ../server pytest` (should be unaffected).
