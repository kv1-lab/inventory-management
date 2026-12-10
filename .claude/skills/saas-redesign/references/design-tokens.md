# Design tokens template

Paste into the global stylesheet, then replace the colour values with the project's dominant palette (keep the names). Values below are a neutral slate/blue default.

```css
:root {
  /* Colour - surfaces & text */
  --color-bg: #f8fafc;          /* app background */
  --color-surface: #ffffff;     /* cards, sidebar, topbar */
  --color-surface-muted: #f1f5f9; /* hover rows, subtle fills */
  --color-border: #e2e8f0;
  --color-border-strong: #cbd5e1;
  --color-text: #0f172a;
  --color-text-muted: #64748b;
  --color-text-subtle: #94a3b8;

  /* Colour - brand & status */
  --color-primary: #2563eb;
  --color-primary-soft: #eff6ff;
  --color-success: #10b981;
  --color-warning: #f59e0b;
  --color-danger: #ef4444;
  --color-info: #3b82f6;

  /* Spacing - 4px scale */
  --space-1: 0.25rem;  /* 4  */
  --space-2: 0.5rem;   /* 8  */
  --space-3: 0.75rem;  /* 12 */
  --space-4: 1rem;     /* 16 */
  --space-5: 1.25rem;  /* 20 */
  --space-6: 1.5rem;   /* 24 */
  --space-8: 2rem;     /* 32 */
  --space-10: 2.5rem;  /* 40 */

  /* Shape & depth */
  --radius-sm: 6px;
  --radius-md: 8px;
  --radius-lg: 12px;
  --shadow-sm: 0 1px 2px rgba(15, 23, 42, 0.05);
  --shadow-md: 0 4px 12px rgba(15, 23, 42, 0.08);

  /* Typography */
  --font-sans: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  --text-xs: 0.75rem;
  --text-sm: 0.875rem;
  --text-base: 0.9375rem;
  --text-lg: 1.125rem;
  --text-xl: 1.5rem;

  /* Layout */
  --sidebar-width: 240px;
  --sidebar-width-collapsed: 72px;
  --topbar-height: 64px;
  --content-max-width: 1600px;
  --transition-fast: 150ms ease;
  --transition-layout: 200ms ease;
}
```

## Dark sidebar variant
Use this when the user wants a dark sidebar with a light content area (the topbar stays white). Contrast was checked to AA on #0f172a.

```css
:root {
  --sidebar-bg: #0f172a;
  --sidebar-border: #1e293b;
  --sidebar-text: #cbd5e1;          /* links at rest */
  --sidebar-text-muted: #94a3b8;    /* subtitle, toggle */
  --sidebar-hover-bg: #1e293b;
  --sidebar-active-bg: rgba(59, 130, 246, 0.15);
  --sidebar-active-text: #ffffff;
  --sidebar-active-icon: #60a5fa;
  --sidebar-indicator: #3b82f6;     /* 3px bar on the left of the active link */
  --sidebar-focus: #60a5fa;
}
```
For a light sidebar, point the same tokens at `--color-surface`, `--color-border`, `--color-text-muted`, `--color-surface-muted` and `--color-primary-soft`/`--color-primary`.

## Usage rules
- **Spacing**: page padding `--space-8`; gap between cards `--space-6`; card padding `--space-6`; inside-card gaps `--space-3`/`--space-4`. Do not use odd values (e.g. 1.1rem, 13px).
- **Radius**: controls `--radius-sm`, cards `--radius-lg`.
- **Borders over shadows**: cards use a 1px `--color-border` with `--shadow-sm`; reserve `--shadow-md` for hover and dropdowns.
- **Text**: page titles `--text-xl` weight 650; section labels `--text-xs` uppercase, letter-spacing 0.05em, `--color-text-muted`.
- **Status colours** only for status (badges, deltas, progress), never for decoration.
