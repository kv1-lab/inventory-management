# Verification checklist

Report each item as pass/fail with evidence. Do not claim a pass you did not observe.

If browser automation tools are not available, headless Chrome works: use `--headless=new --screenshot` for static captures. For clicks, localStorage and reloads, drive it through the DevTools protocol from a small Node script (Node 22+ has a global `WebSocket`), using a temporary `--user-data-dir`.

## Build
- [ ] Production build succeeds (`npm run build` or the project's equivalent) with no new warnings.

## Every route
- [ ] Each routed page renders, data loads, no console errors.
- [ ] Exactly one sidebar item is active and it matches the page; `/` is not active on other pages.
- [ ] Top bar title matches the page.

## Sidebar
- [ ] Collapse toggle switches between full width and icon rail with a smooth transition.
- [ ] Collapsed state survives a page reload (localStorage).
- [ ] Below ~1024px the rail is forced; widening restores the saved preference.
- [ ] Collapsed links show a tooltip (`title`) and keep an accessible name.
- [ ] Keyboard: Tab reaches every link and the toggle, focus ring visible.

## Layout & consistency
- [ ] Sticky elements (top bar, filter bar) stay aligned while scrolling; nothing hides under the top bar.
- [ ] Wide tables/charts do not cause horizontal page scroll.
- [ ] Cards, grids and page headers share the same padding/gap rhythm.
- [ ] Dropdowns and modals still open above everything (z-index) and work.

## i18n
- [ ] Switch every supported locale: sidebar, top bar and new labels are translated; no raw keys shown.

## Scope
- [ ] `git diff --stat` touches only presentation files (shell, sidebar, composable, styles, locales).
- [ ] No backend, API, or data-logic changes; backend tests still pass if present.
- [ ] Before/after screenshots shared with the user.
