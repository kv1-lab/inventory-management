<template>
  <aside id="app-sidebar" class="sidebar" :class="{ 'is-collapsed': collapsed }">
    <div class="sidebar-brand">
      <!-- Short mark shown in the collapsed rail; the full name stays in the DOM for screen readers -->
      <span class="brand-mark" aria-hidden="true">CC</span>
      <div class="brand-text">
        <span class="brand-name">{{ t('nav.companyName') }}</span>
        <span class="brand-subtitle">{{ t('nav.subtitle') }}</span>
      </div>
    </div>

    <nav class="sidebar-nav" :aria-label="t('nav.mainNavigation')">
      <!-- "/" would match every route as a prefix, so it uses exact matching only -->
      <router-link
        v-for="item in navItems"
        :key="item.path"
        :to="item.path"
        class="sidebar-link"
        :exact-active-class="item.path === '/' ? 'is-active' : ''"
        :active-class="item.path === '/' ? '' : 'is-active'"
        :title="collapsed ? t(item.labelKey) : undefined"
      >
        <svg
          class="sidebar-icon"
          viewBox="0 0 24 24"
          aria-hidden="true"
          focusable="false"
        >
          <path v-for="d in item.icon" :key="d" :d="d" />
        </svg>
        <span class="sidebar-label">{{ t(item.labelKey) }}</span>
      </router-link>
    </nav>

    <!-- Hidden below 1024px: the rail is forced there, so the toggle would do nothing -->
    <button
      v-if="!isNarrow"
      type="button"
      class="sidebar-toggle"
      aria-controls="app-sidebar"
      :aria-expanded="String(!collapsed)"
      :aria-label="collapsed ? t('nav.expandSidebar') : t('nav.collapseSidebar')"
      :title="collapsed ? t('nav.expandSidebar') : undefined"
      @click="toggle"
    >
      <svg
        class="sidebar-icon toggle-icon"
        viewBox="0 0 24 24"
        aria-hidden="true"
        focusable="false"
      >
        <path d="M15 18l-6-6 6-6" />
      </svg>
      <span class="sidebar-label">{{ t('nav.collapseSidebar') }}</span>
    </button>
  </aside>
</template>

<script>
import { useI18n } from '../composables/useI18n'
import { useSidebar } from '../composables/useSidebar'
import { navItems } from '../navigation'

export default {
  name: 'AppSidebar',
  setup() {
    const { t } = useI18n()
    const { collapsed, isNarrow, toggle } = useSidebar()

    return {
      t,
      navItems,
      collapsed,
      isNarrow,
      toggle
    }
  }
}
</script>

<style scoped>
.sidebar {
  position: sticky;
  top: 0;
  height: 100vh;
  display: flex;
  flex-direction: column;
  background: var(--sidebar-bg);
  border-right: 1px solid var(--sidebar-border);
  overflow: hidden;
}

/* Brand */
.sidebar-brand {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  height: var(--topbar-height);
  padding: 0 var(--space-4);
  border-bottom: 1px solid var(--sidebar-border);
  flex-shrink: 0;
}

.brand-mark {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  flex-shrink: 0;
  border-radius: var(--radius-md);
  background: var(--color-primary);
  color: var(--sidebar-active-text);
  font-size: var(--text-sm);
  font-weight: 700;
  letter-spacing: 0.025em;
}

.brand-text {
  display: flex;
  flex-direction: column;
  min-width: 0;
}

.brand-name {
  font-size: var(--text-base);
  font-weight: 700;
  color: var(--sidebar-active-text);
  letter-spacing: -0.015em;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.brand-subtitle {
  font-size: var(--text-xs);
  color: var(--sidebar-text-muted);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

/* Navigation */
.sidebar-nav {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: var(--space-1);
  padding: var(--space-4) 0;
  overflow-y: auto;
}

.sidebar-link,
.sidebar-toggle {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  height: 40px;
  padding: 0 var(--space-3);
  margin: 0 var(--space-3);
  border-radius: var(--radius-md);
  color: var(--sidebar-text);
  text-decoration: none;
  font-size: var(--text-sm);
  font-weight: 500;
  white-space: nowrap;
  transition: background-color var(--transition-fast), color var(--transition-fast);
}

.sidebar-link {
  position: relative;
}

.sidebar-link:hover,
.sidebar-toggle:hover {
  background: var(--sidebar-hover-bg);
  color: var(--sidebar-active-text);
}

.sidebar-link.is-active {
  background: var(--sidebar-active-bg);
  color: var(--sidebar-active-text);
}

/* 3px accent bar on the left edge of the sidebar, aligned with the active link */
.sidebar-link.is-active::before {
  content: '';
  position: absolute;
  left: calc(-1 * var(--space-3));
  top: var(--space-2);
  bottom: var(--space-2);
  width: 3px;
  border-radius: 0 3px 3px 0;
  background: var(--sidebar-indicator);
}

.sidebar-link.is-active .sidebar-icon {
  color: var(--sidebar-active-icon);
}

.sidebar-link:focus-visible,
.sidebar-toggle:focus-visible {
  outline: 2px solid var(--sidebar-focus);
  outline-offset: 2px;
}

.sidebar-icon {
  width: 20px;
  height: 20px;
  flex-shrink: 0;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.75;
  stroke-linecap: round;
  stroke-linejoin: round;
}

/* Collapse toggle pinned to the bottom */
.sidebar-toggle {
  margin-top: auto;
  margin-bottom: var(--space-4);
  color: var(--sidebar-text-muted);
  background: none;
  border: none;
  font-family: inherit;
  cursor: pointer;
  text-align: left;
}

.toggle-icon {
  transition: transform var(--transition-layout);
}

/* Collapsed rail */
.is-collapsed .brand-text,
.is-collapsed .sidebar-label {
  /* Visually hidden but still read by screen readers */
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip: rect(0 0 0 0);
  white-space: nowrap;
}

.is-collapsed .sidebar-brand {
  justify-content: center;
  padding: 0;
}

.is-collapsed .sidebar-link,
.is-collapsed .sidebar-toggle {
  justify-content: center;
  padding: 0;
}

.is-collapsed .toggle-icon {
  transform: rotate(180deg);
}
</style>
