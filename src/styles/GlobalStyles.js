/* hallmark · redesign · app screen · direction: front desk ledger (custom) · signature: cabin key-tag numbers in mono */
/* critique: chrome quiet on warm graphite; colour lives in pine accent, status and the charts */
import { createGlobalStyle } from "styled-components";

/*
  The Wild Oasis — front desk design system
  Product:   staff console for a small cabin hotel (bookings, check-ins, cabins, rates)
  Character: calm, exact, a little warm
  World:     a lodge front desk — ledger paper, pine, brass key tags
  Moments:   the sales chart and the cabin key tags
  Signature: cabin numbers set as mono key tags

  Token names follow Astryx's semantic roles (text / background / border /
  accent / status / radius / size). The older --color-grey-* and
  --color-brand-* names stay as aliases so every component keeps working.
*/

const GlobalStyles = createGlobalStyle`
:root {
  /* ── Type ── */
  --font-ui: "Hanken Grotesk", system-ui, sans-serif;
  --font-display: "Newsreader", Georgia, serif;
  --font-mono: "JetBrains Mono", ui-monospace, monospace;

  --text-xs: 1.2rem;
  --text-sm: 1.3rem;
  --text-body: 1.4rem;
  --text-md: 1.6rem;
  --text-lg: 2rem;
  --text-xl: 2.8rem;
  --text-2xl: 3.6rem;

  /* ── Radius (control 8, card 12, panel 16) ── */
  --radius-inner: 4px;
  --radius-element: 8px;
  --radius-container: 12px;
  --radius-page: 16px;
  --radius-full: 999px;

  --border-radius-tiny: var(--radius-inner);
  --border-radius-sm: var(--radius-element);
  --border-radius-md: var(--radius-element);
  --border-radius-lg: var(--radius-container);
  --border-radius-xl: var(--radius-container);

  /* ── Size ── */
  --size-element-sm: 3.2rem;
  --size-element-md: 3.6rem;
  --size-element-lg: 4.4rem;

  /* ── Spacing ── */
  --spacing-bento-gap: 1.6rem;
  --spacing-container: 3.2rem;

  /* ── Motion ── */
  --ease: cubic-bezier(0.2, 0, 0, 1);
  --dur-fast: 120ms;
  --dur-enter: 200ms;
  --transition-surface: color var(--dur-fast) var(--ease),
    background-color var(--dur-fast) var(--ease),
    border-color var(--dur-fast) var(--ease);

  &, &.light-mode {
    /* Semantic roles */
    --color-background-body: #f6f5f2;
    --color-background-surface: #ffffff;
    --color-background-muted: #efeeea;
    --color-text-primary: #1c1b18;
    --color-text-secondary: #5c5a54;
    --color-text-muted: #8b8880;
    --color-border: rgba(28, 27, 24, 0.09);
    --color-border-emphasized: rgba(28, 27, 24, 0.16);
    --color-border-control: rgba(28, 27, 24, 0.2);
    --color-accent: #2d5a45;
    --color-accent-hover: #244a38;
    --color-on-accent: #ffffff;
    --color-focus: #2d5a45;

    /* Neutral ramp (warm graphite) */
    --color-grey-0: #ffffff;
    --color-grey-50: #f6f5f2;
    --color-grey-100: #ebe9e4;
    --color-grey-200: #dedcd6;
    --color-grey-300: #c8c5be;
    --color-grey-400: #8b8880;
    --color-grey-500: #6b6862;
    --color-grey-600: #4a4843;
    --color-grey-700: #33312d;
    --color-grey-800: #1c1b18;
    --color-grey-900: #0f0e0c;

    --color-tertiary-bg: var(--color-background-body);
    --color-tertiary-card: var(--color-background-surface);
    --color-tertiary-border: var(--color-grey-100);

    /* Pine */
    --color-brand-50: #eef3f0;
    --color-brand-100: #dbe6df;
    --color-brand-200: #b9cec1;
    --color-brand-500: #4a7a62;
    --color-brand-600: #2d5a45;
    --color-brand-700: #244a38;
    --color-brand-800: #1b382b;
    --color-brand-900: #12261d;

    /* Brass (secondary, used rarely) */
    --color-accent-100: #f3e9dc;
    --color-accent-500: #94612f;
    --color-accent-600: #7a4e24;
    --color-accent-700: #7a4e24;

    /* Status, toned to sit in the palette */
    --color-blue-100: #e6ecf1;
    --color-blue-700: #3d5a73;
    --color-green-100: #e5eee8;
    --color-green-700: #2f6247;
    --color-yellow-100: #f5ecda;
    --color-yellow-700: #7d5a1c;
    --color-silver-100: #ebe9e4;
    --color-silver-700: #4a4843;
    --color-indigo-100: #ece8f0;
    --color-indigo-700: #554670;
    --color-red-100: #f6e4e0;
    --color-red-700: #a23b2e;
    --color-red-800: #862f24;

    /* Charts */
    --color-chart-primary: #2d5a45;
    --color-chart-secondary: #c8c5be;
    --color-chart-grid: rgba(28, 27, 24, 0.07);
    --color-chart-label: #8b8880;

    --backdrop-color: rgba(15, 14, 12, 0.32);

    --shadow-sm: 0 1px 2px rgba(15, 14, 12, 0.05);
    --shadow-md: 0 4px 12px rgba(15, 14, 12, 0.06);
    --shadow-lg: 0 12px 32px rgba(15, 14, 12, 0.1), 0 1px 2px rgba(15, 14, 12, 0.06);

    --image-grayscale: 0;
    --image-opacity: 100%;
  }

  &.dark-mode {
    --color-background-body: #121211;
    --color-background-surface: #1a1a18;
    --color-background-muted: #222220;
    --color-text-primary: #eceae4;
    --color-text-secondary: #b4b1a9;
    --color-text-muted: #85827b;
    --color-border: rgba(236, 234, 228, 0.08);
    --color-border-emphasized: rgba(236, 234, 228, 0.14);
    --color-border-control: rgba(236, 234, 228, 0.18);
    --color-accent: #86b79c;
    --color-accent-hover: #9cc6b0;
    --color-on-accent: #10241a;
    --color-focus: #86b79c;

    --color-grey-0: #1a1a18;
    --color-grey-50: #121211;
    --color-grey-100: #262523;
    --color-grey-200: #31302d;
    --color-grey-300: #45433f;
    --color-grey-400: #77746d;
    --color-grey-500: #9c9991;
    --color-grey-600: #bdbab2;
    --color-grey-700: #d9d6cf;
    --color-grey-800: #eceae4;
    --color-grey-900: #f6f5f1;

    --color-brand-50: #17241d;
    --color-brand-100: #1d3127;
    --color-brand-200: #2a4436;
    --color-brand-500: #5f957a;
    --color-brand-600: #86b79c;
    --color-brand-700: #9cc6b0;
    --color-brand-800: #c2dccd;
    --color-brand-900: #e3efe8;

    --color-accent-100: #2e241a;
    --color-accent-500: #d4a574;
    --color-accent-600: #e2bd94;
    --color-accent-700: #e2bd94;

    --color-blue-100: #1e2a35;
    --color-blue-700: #a9c1d6;
    --color-green-100: #1b2b22;
    --color-green-700: #9cc6b0;
    --color-yellow-100: #302716;
    --color-yellow-700: #dfc28c;
    --color-silver-100: #262523;
    --color-silver-700: #bdbab2;
    --color-indigo-100: #27222f;
    --color-indigo-700: #c2b6d6;
    --color-red-100: #34201c;
    --color-red-700: #e7a092;
    --color-red-800: #f0b6aa;

    --color-chart-primary: #86b79c;
    --color-chart-secondary: #45433f;
    --color-chart-grid: rgba(236, 234, 228, 0.07);
    --color-chart-label: #85827b;

    --backdrop-color: rgba(0, 0, 0, 0.5);

    --shadow-sm: none;
    --shadow-md: 0 4px 12px rgba(0, 0, 0, 0.3);
    --shadow-lg: 0 12px 32px rgba(0, 0, 0, 0.45);

    --image-grayscale: 10%;
    --image-opacity: 90%;
  }
}

*,
*::before,
*::after {
  box-sizing: border-box;
  padding: 0;
  margin: 0;
}

html {
  font-size: 62.5%;
  overflow-x: clip;
}

body {
  font-family: var(--font-ui);
  color: var(--color-text-primary);
  background-color: var(--color-background-body);
  overflow-x: clip;
  min-height: 100vh;
  line-height: 1.55;
  font-size: var(--text-body);
  font-feature-settings: "ss01", "cv11";
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

input,
button,
textarea,
select {
  font: inherit;
  color: inherit;
}

button {
  cursor: pointer;
}

*:disabled {
  cursor: not-allowed;
}

select:disabled,
input:disabled {
  background-color: var(--color-background-muted);
  color: var(--color-text-muted);
}

:focus {
  outline: none;
}

:focus-visible {
  outline: 2px solid var(--color-focus);
  outline-offset: 2px;
}

input:focus-visible,
textarea:focus-visible,
select:focus-visible {
  outline-offset: 0;
}

button:has(svg) {
  line-height: 0;
}

a {
  color: inherit;
  text-decoration: none;
}

ul {
  list-style: none;
}

p,
h1,
h2,
h3,
h4,
h5,
h6 {
  overflow-wrap: break-word;
  min-width: 0;
}

h1, h2, h3, h4, h5, h6 {
  font-weight: 500;
}

img {
  max-width: 100%;
  filter: grayscale(var(--image-grayscale)) opacity(var(--image-opacity));
}

::selection {
  background-color: var(--color-brand-100);
}

::-webkit-scrollbar {
  width: 8px;
  height: 8px;
}

::-webkit-scrollbar-track {
  background: transparent;
}

::-webkit-scrollbar-thumb {
  background: var(--color-grey-200);
  border-radius: var(--radius-full);
  border: 2px solid transparent;
  background-clip: content-box;
}

::-webkit-scrollbar-thumb:hover {
  background-color: var(--color-grey-300);
}

::view-transition-old(root),
::view-transition-new(root) {
  animation-duration: 240ms;
  animation-timing-function: cubic-bezier(0.2, 0, 0, 1);
}

@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 1ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 1ms !important;
    scroll-behavior: auto !important;
  }
}
`;

export default GlobalStyles;
