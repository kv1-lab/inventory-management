// Single source of truth for the main navigation. Used by AppSidebar (links)
// and App.vue (top bar page title).
// `icon` is a list of SVG path `d` strings (24x24 outline, Lucide-style),
// rendered as <path> elements so no v-html is needed.
export const navItems = [
  {
    path: '/',
    labelKey: 'nav.overview',
    icon: [
      'M3 3h7v9H3z',
      'M14 3h7v5h-7z',
      'M14 12h7v9h-7z',
      'M3 16h7v5H3z'
    ]
  },
  {
    path: '/inventory',
    labelKey: 'nav.inventory',
    icon: [
      'M21 8l-9-5-9 5v8l9 5 9-5z',
      'M3 8l9 5 9-5',
      'M12 13v8'
    ]
  },
  {
    path: '/orders',
    labelKey: 'nav.orders',
    icon: [
      'M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z',
      'M3 6h18',
      'M16 10a4 4 0 0 1-8 0'
    ]
  },
  {
    path: '/spending',
    labelKey: 'nav.finance',
    icon: [
      'M12 2v20',
      'M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6'
    ]
  },
  {
    path: '/demand',
    labelKey: 'nav.demandForecast',
    icon: [
      'M3 3v18h18',
      'M7 15l4-4 3 3 6-6',
      'M15 8h5v5'
    ]
  },
  {
    path: '/reports',
    labelKey: 'nav.reports',
    icon: [
      'M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z',
      'M14 2v6h6',
      'M8 13h8',
      'M8 17h5'
    ]
  }
]
