# Palette's UX Journal 🎨

## 2025-02-14 - Accessible Interactivity in Dark Mode Portfolios
**Learning:** Custom progress bar visualizations (like skill levels), dynamic content filter buttons (like project categories), and toast notifications frequently lack critical ARIA attributes. Without explicit roles (`role="status"`, `role="progressbar"`), state properties (`aria-pressed`), and explicit label-input mappings (`htmlFor` and `id`), screen reader users receive zero context regarding active selections, progress levels, or async operation outcomes.
**Action:** Always verify custom interactive components or visual trackers have corresponding accessibility attributes so they are descriptive for assistive technologies.
