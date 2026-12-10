---
name: saas-redesign
description: Redesign a Vue 3 application's UI into a modern SaaS-style interface - a collapsible vertical sidebar on the left instead of a top nav bar, a slim top bar, design tokens, consistent spacing and a polished professional look. Use when asked to redesign/modernize the UI, give an app a SaaS look, move navigation into a sidebar, replace the top nav, or unify spacing and styling in a Vue 3 (Vite, vue-router) project.
---

# SaaS Redesign for Vue 3 Apps

Turn a top-nav Vue 3 app into a SaaS-style shell: **left sidebar (collapsible to an icon rail) + slim top bar + content**, driven by CSS design tokens so spacing and colour are consistent everywhere.

This is a **presentation-layer** change. Never alter data fetching, API calls, stores/composables' business logic, routes' paths, or i18n keys that already exist.

## Before you start

1. Read the project's `CLAUDE.md` (root and `client/`). Obey its rules - in particular agent-delegation rules (e.g. "all `.vue` edits go through the `vue-expert` agent"), design-system constraints and "no emojis" rules.
2. If `references/<project-name>.md` exists in this skill folder (match the repo folder name), read it: it lists known file paths and pitfalls for that project.
3. Take a "before" screenshot of the main page so the user can compare.

## Workflow

### 1. Discover
Locate, don't assume:
- **Router**: `createRouter(` (often `src/main.js` or `src/router/index.js`) - list every routed path.
- **Shell**: the component that renders `<router-view>` (usually `App.vue`) and its nav markup (`router-link`s, header).
- **Global styles**: unscoped `<style>` in the shell, `src/assets/*.css`, `src/style.css`, or `main.css`.
- **i18n**: how labels are produced (`t('nav.x')`, `$t`, plain strings). Note hard-coded labels.
- **Coupled offsets**: `grep -rn "sticky\|position: fixed\|top: [0-9]" src/` - anything offset by the old header height.
- **Palette**: `grep -rhoE "#[0-9a-fA-F]{6}" src | sort | uniq -c | sort -rn | head -20` - reuse the dominant colours; do not invent a new brand.

### 2. Tokens first
Add CSS custom properties on `:root` in the global stylesheet using the template in `references/design-tokens.md`. Map existing colours onto tokens. Every new or touched rule must use tokens, not raw hex/px.

### 3. Shell layout
Restructure the shell as described in `references/layout-patterns.md`:
```
.app-shell (grid: sidebar | main)
├── <aside class="sidebar">   brand · <nav> items · collapse toggle
└── .app-main
    ├── <header class="topbar">  page title · existing utilities (profile, language, ...)
    ├── optional sub-bar (filters)  - sticky under the topbar
    └── <main class="main-content"> <router-view/>
```
Put the sidebar in its own component (`AppSidebar.vue`). Keep modals, global listeners and existing shell logic intact.

### 4. Sidebar
- Define nav items **once** as an array `{ path, labelKey, icon }`; render with `v-for` keyed by `path`.
- Icons: inline SVG (24x24 viewBox, `stroke="currentColor"`, `aria-hidden="true"`). Never emojis, no new icon dependency unless the project already has one.
- Active state: `router-link` with `exact-active-class` for `/`, `active-class` for others (or compare `$route.path`).
- Brand block at the top (full name expanded, short mark collapsed), collapse toggle pinned at the bottom.

### 5. Collapse behaviour
Create a `useSidebar` composable (module-level singleton ref, like other shared composables):
- `collapsed` persisted to `localStorage` (`sidebar-collapsed`); `toggle()`.
- Auto-collapse under ~1024px via `matchMedia`, without overwriting the user's saved preference.
- The shell sets `--sidebar-current` to the expanded or collapsed width; animate `grid-template-columns`/width with a short transition.
- Collapsed: hide labels (keep them in the DOM, visually hidden), add `title` + `aria-label` to links, toggle button carries `aria-expanded` and a translated label.

### 6. Top bar
Height `var(--topbar-height)`, sticky, white, bottom border. Left: current page title derived from the same nav array (`route.path` → `labelKey`). Right: move the existing utility components here unchanged.

### 7. Fix coupled offsets
Replace every offset tied to the old header (e.g. `top: 70px`) with `var(--topbar-height)`.

### 8. Consistency pass
Convert shared/global classes (cards, stat cards, tables, badges, buttons, page headers, form controls) to tokens and a single spacing rhythm. Keep class names so views keep working. Only touch view files for obvious spacing outliers; do not rewrite them.

**The sidebar takes 240px of content width. Expect these regressions and fix them:**
- **Orphaned grid items**: `auto-fit` grids sized for the full width now wrap as 4 + 1 or 3 + 1. Lower the `minmax()` minimum, or use fixed column counts (e.g. 5 → 3 + 2 → 2) chosen by **container queries** (`container-type: inline-size` on the page root). Those follow the real content width, which changes when the sidebar collapses; viewport media queries don't.
- **Horizontal overflow**: `repeat(n, 1fr)` cannot shrink below its content. Use `repeat(n, minmax(0, 1fr))` and stack below a container width.
- **Wrapped table cells**: codes like `ABC-123` break at the hyphen. Use `white-space: nowrap` only on identifier cells (e.g. `td:first-child`) and badges, never on every `td`: it is inherited, so it breaks popovers inside cells and stops long free text from wrapping.
- **Duplicated view styles**: views often redefine `.page-header` or grids in scoped CSS, which overrides your global tokens. Grep for them.

### 9. Guardrails
- New labels → add keys to **every** locale file.
- Semantic landmarks (`<aside>`, `<nav aria-label>`, `<header>`, `<main>`), visible `:focus-visible` outlines, AA contrast.
- Add a short comment wherever logic is non-obvious (media-query vs saved preference, offset tokens, etc.).
- No backend changes. No new runtime dependencies.

### 10. Verify
Run through `references/checklist.md` and report results honestly, with before/after screenshots.
