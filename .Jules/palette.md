# Palette's Journal - UX & Accessibility Learnings

## 2025-05-18 - Dynamic ARIA labels and Pressed States for Toggle Controls
**Learning:** Interactive category filter buttons and theme toggles in modern dark-mode portfolios frequently lack active toggle semantics (`aria-pressed`) and visible focus rings (`focus-visible:ring-2`), hindering screen reader clarity and keyboard navigation. Explicit `aria-label` dynamic updates ("Switch to light/dark theme") alongside native tooltips (`title`) significantly improve usability.
**Action:** Always provide dynamic ARIA descriptions and `aria-pressed` states for multi-option filter buttons and stateful toggle icons.
