import { ref, computed } from 'vue'

// Shared sidebar state (singleton pattern, like useFilters)
const STORAGE_KEY = 'sidebar-collapsed'

// The user's explicit choice, persisted across reloads
const userCollapsed = ref(localStorage.getItem(STORAGE_KEY) === 'true')

// Viewport state is tracked separately from the saved preference so that
// shrinking the window forces the icon rail without overwriting what the user
// chose on a wide screen; widening again restores their preference.
const narrowQuery = window.matchMedia('(max-width: 1023px)')
const isNarrow = ref(narrowQuery.matches)
narrowQuery.addEventListener('change', (e) => {
  isNarrow.value = e.matches
})

export function useSidebar() {
  const collapsed = computed(() => isNarrow.value || userCollapsed.value)

  const toggle = () => {
    // On narrow screens the rail is forced; ignore clicks so the saved
    // preference is never flipped by a toggle that has no visible effect.
    if (isNarrow.value) return
    userCollapsed.value = !userCollapsed.value
    localStorage.setItem(STORAGE_KEY, String(userCollapsed.value))
  }

  return {
    collapsed,
    isNarrow,
    toggle
  }
}
