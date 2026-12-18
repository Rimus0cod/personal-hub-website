# Design System — Personal Hub Website

## Visual Direction

Premium dark fitness technology: calm, high-contrast, structured around deep navy surfaces and crisp slate borders, aligned with the Personal Hub brand emblem.

## Color Tokens (`src/styles/tokens.css`)

| Token | Value | Usage |
| --- | --- | --- |
| `--color-bg` | `#080D16` | Page background |
| `--color-surface` | `#111B29` | Cards, panels, header/footer surfaces |
| `--color-surface-elevated` | `#162234` | Hover states, elevated dialogs |
| `--color-border` | `#1E293B` | Subtle 1px structural borders |
| `--color-border-strong` | `#334155` | Interactive hover borders |
| `--color-accent` | `#60A5FA` | Primary actions, active indicators, highlights |
| `--color-accent-hover` | `#93C5FD` | Accent hover state |
| `--color-brand-mark` | `#4A66B8` | App icon background (verified from `ic_launcher_background.xml`) |
| `--color-text-primary` | `#F8FAFC` | Headings and primary copy |
| `--color-text-secondary` | `#94A3B8` | Descriptions and secondary metadata |
| `--color-text-muted` | `#64748B` | Captions and status hints |

## Typography

- **Font**: `Manrope Variable` (`@fontsource-variable/manrope`) with Cyrillic and Latin support, bundled locally so there is no external font CDN dependency.
- **Fluid Scale**:
  - `--text-display`: `clamp(2rem, 1.35rem + 2.6vw, 3.375rem)`
  - `--text-h1`: `clamp(1.75rem, 1.25rem + 1.8vw, 2.5rem)`
  - `--text-h2`: `clamp(1.375rem, 1.1rem + 1vw, 1.875rem)`
  - `--text-h3`: `clamp(1.0625rem, 0.98rem + 0.35vw, 1.25rem)`

## Accessibility & Motion

- Minimum `44px` interactive height on buttons, header links, and mobile menu controls.
- Visible `:focus-visible` outlines (`2px solid var(--color-accent)`).
- Skip-to-content link at the top of `BaseLayout.astro`.
- Both CSS (`@media (prefers-reduced-motion: reduce)`) and React (`useReducedMotion()`) disable non-essential motion when requested by the OS.
