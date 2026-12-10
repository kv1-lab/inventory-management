# Layout patterns

## Shell (App.vue or equivalent)

```vue
<template>
  <div class="app-shell" :class="{ 'is-collapsed': collapsed }">
    <AppSidebar />
    <div class="app-main">
      <header class="topbar">
        <h1 class="topbar-title">{{ pageTitle }}</h1>
        <div class="topbar-actions"><!-- existing utilities --></div>
      </header>
      <!-- optional sticky sub-bar, e.g. <FilterBar /> -->
      <main class="main-content"><router-view /></main>
    </div>
  </div>
</template>
```

```css
.app-shell {
  /* The sidebar column width follows the collapse state through one variable. */
  --sidebar-current: var(--sidebar-width);
  display: grid;
  grid-template-columns: var(--sidebar-current) minmax(0, 1fr);
  min-height: 100vh;
  transition: grid-template-columns var(--transition-layout);
}
.app-shell.is-collapsed { --sidebar-current: var(--sidebar-width-collapsed); }
.app-main { min-width: 0; display: flex; flex-direction: column; }
.topbar {
  position: sticky; top: 0; z-index: 50;
  height: var(--topbar-height);
  display: flex; align-items: center; justify-content: space-between;
  padding: 0 var(--space-8);
  background: var(--color-surface);
  border-bottom: 1px solid var(--color-border);
}
.main-content { padding: var(--space-8); max-width: var(--content-max-width); width: 100%; }
```

`minmax(0, 1fr)` and `min-width: 0` stop wide tables/charts from pushing the grid wider than the viewport.

## Sidebar component

```vue
<aside class="sidebar" :aria-label="t('nav.mainNavigation')">
  <div class="sidebar-brand">...</div>
  <nav class="sidebar-nav">
    <router-link
      v-for="item in navItems" :key="item.path" :to="item.path"
      class="sidebar-link"
      :exact-active-class="item.path === '/' ? 'is-active' : ''"
      :active-class="item.path === '/' ? '' : 'is-active'"
      :title="collapsed ? t(item.labelKey) : undefined"
    >
      <svg class="sidebar-icon" viewBox="0 0 24 24" aria-hidden="true" v-html="item.icon" />
      <span class="sidebar-label">{{ t(item.labelKey) }}</span>
    </router-link>
  </nav>
  <button class="sidebar-toggle" :aria-expanded="!collapsed" @click="toggle">...</button>
</aside>
```

```css
.sidebar {
  position: sticky; top: 0; height: 100vh;
  display: flex; flex-direction: column;
  background: var(--color-surface);
  border-right: 1px solid var(--color-border);
  overflow: hidden;
}
.sidebar-link {
  display: flex; align-items: center; gap: var(--space-3);
  height: 40px; padding: 0 var(--space-3); margin: 0 var(--space-3);
  border-radius: var(--radius-md);
  color: var(--color-text-muted); text-decoration: none; font-weight: 500;
}
.sidebar-link:hover { background: var(--color-surface-muted); color: var(--color-text); }
.sidebar-link.is-active { background: var(--color-primary-soft); color: var(--color-primary); }
.sidebar-link:focus-visible { outline: 2px solid var(--color-primary); outline-offset: 2px; }
.sidebar-icon { width: 20px; height: 20px; flex-shrink: 0; fill: none; stroke: currentColor; stroke-width: 1.75; }
.is-collapsed .sidebar-label { /* visually hidden, still readable by screen readers */
  position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap;
}
```

Icon paths: keep each as a string of `<path .../>` elements (Lucide/Feather-style outline, 24x24). Only use `v-html` with static strings defined in the component, never with data.

## useSidebar composable

```js
import { ref, computed } from 'vue'

const STORAGE_KEY = 'sidebar-collapsed'
const userCollapsed = ref(localStorage.getItem(STORAGE_KEY) === 'true')
const narrowQuery = window.matchMedia('(max-width: 1023px)')
const isNarrow = ref(narrowQuery.matches)
// Keep the viewport state separate from the saved preference so a resize never
// overwrites what the user chose on a wide screen.
narrowQuery.addEventListener('change', (e) => { isNarrow.value = e.matches })

export function useSidebar() {
  const collapsed = computed(() => isNarrow.value || userCollapsed.value)
  const toggle = () => {
    userCollapsed.value = !userCollapsed.value
    localStorage.setItem(STORAGE_KEY, String(userCollapsed.value))
  }
  return { collapsed, toggle, isNarrow }
}
```
On narrow screens the toggle can be hidden or disabled, since the rail is forced.
