---
name: RepForge
colors:
  surface: '#101415'
  surface-dim: '#101415'
  surface-bright: '#363a3b'
  surface-container-lowest: '#0b0f10'
  surface-container-low: '#181c1d'
  surface-container: '#1c2021'
  surface-container-high: '#272b2c'
  surface-container-highest: '#313536'
  on-surface: '#e0e3e4'
  on-surface-variant: '#c4c9b3'
  inverse-surface: '#e0e3e4'
  inverse-on-surface: '#2d3132'
  outline: '#8e937f'
  outline-variant: '#444938'
  surface-tint: '#abd551'
  primary: '#ffffff'
  on-primary: '#253600'
  primary-container: '#c6f26a'
  on-primary-container: '#506e00'
  inverse-primary: '#4b6700'
  secondary: '#76db9b'
  on-secondary: '#00391e'
  secondary-container: '#007b46'
  on-secondary-container: '#a8ffc4'
  tertiary: '#ffffff'
  on-tertiary: '#233145'
  tertiary-container: '#d5e3fe'
  on-tertiary-container: '#57657c'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#c6f26a'
  primary-fixed-dim: '#abd551'
  on-primary-fixed: '#141f00'
  on-primary-fixed-variant: '#374e00'
  secondary-fixed: '#92f7b6'
  secondary-fixed-dim: '#76db9b'
  on-secondary-fixed: '#00210f'
  on-secondary-fixed-variant: '#00522d'
  tertiary-fixed: '#d5e3fe'
  tertiary-fixed-dim: '#b9c7e1'
  on-tertiary-fixed: '#0e1c2f'
  on-tertiary-fixed-variant: '#3a475d'
  background: '#101415'
  on-background: '#e0e3e4'
  surface-variant: '#313536'
typography:
  display-lg:
    fontFamily: Space Grotesk
    fontSize: 48px
    fontWeight: '700'
    lineHeight: 52px
    letterSpacing: -0.02em
  display-lg-mobile:
    fontFamily: Space Grotesk
    fontSize: 32px
    fontWeight: '700'
    lineHeight: 36px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Space Grotesk
    fontSize: 32px
    fontWeight: '700'
    lineHeight: 38px
    letterSpacing: -0.015em
  headline-md:
    fontFamily: Space Grotesk
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 30px
    letterSpacing: -0.01em
  headline-sm:
    fontFamily: Space Grotesk
    fontSize: 20px
    fontWeight: '600'
    lineHeight: 26px
    letterSpacing: -0.005em
  title-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '600'
    lineHeight: 24px
  body-lg:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  body-md:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
  body-sm:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '400'
    lineHeight: 18px
  label-lg:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '600'
    lineHeight: 20px
    letterSpacing: 0.01em
  label-md:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '600'
    lineHeight: 16px
    letterSpacing: 0.02em
  label-sm:
    fontFamily: Inter
    fontSize: 11px
    fontWeight: '600'
    lineHeight: 14px
    letterSpacing: 0.04em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  gutter: 1rem
  margin: 1.5rem
  space-xs: 0.25rem
  space-sm: 0.5rem
  space-md: 1rem
  space-lg: 1.5rem
  space-xl: 2rem
---

## Brand & Style

This design system embodies an athletic, high-performance, and disciplined aesthetic tailored for dedicated gym-goers, strength athletes, and fitness enthusiasts. It balances raw physical intensity with refined digital precision—evoking focus, momentum, and measurable progress without visual clutter.

The visual direction blends **High-Contrast / Bold** typography and **Minimalism** with **Tonal Layering**. Deep charcoal-slate surfaces establish a focused, distraction-free training environment, while electric lime accents cut through the dark canvas to direct attention to primary actions, active workout states, and performance milestones. Sharp geometric headlines paired with clean, utilitarian UI copy ensure effortless readability both in-gym and on desktop dashboards.

## Colors

The design system uses a dark-mode-first palette engineered for high contrast, low eye strain in dim gym environments, and unmistakable visual hierarchy.

- **Surfaces & Canvas:** `#15191A` serves as the primary application background. `#1D2323` is used for secondary surfaces, navigation rails, and nested containers. `#252C2B` defines elevated cards, modals, and interactive tiles.
- **Primary Accent (`#C7F36B`):** Electric lime green is reserved strictly for primary CTAs, active navigation states, selected filters, progress indicators, and key performance highlights. Text placed on `#C7F36B` must always use `#15191A` for maximum legibility.
- **Typography & Borders:** Primary text uses `#F4F4EF` (warm off-white) to prevent harsh halation against dark backgrounds. Secondary text, metadata, and axis labels use `#A5ADA8`. Structural dividers and 1px component borders use `#353D3B`.
- **Semantic States:** `#75D99A` indicates workout completion, personal records, and success states. `#F5BE61` signals caution, rest-timer warnings, or approaching limits. `#FF6868` communicates destructive actions, form errors, and missed targets.

Avoid gradients, neon glows, or decorative color washes; let crisp surface contrast and targeted `#C7F36B` accents carry the visual weight.

## Typography

Typography pairs the geometric, athletic tension of **Space Grotesk** for display and section headlines with the neutral, high-legibility precision of **Inter** for body copy, form controls, and data-dense workout logs.

- **Display & Headlines:** Space Grotesk is used at bold and semibold weights with tight negative letter spacing to create compact, impactful headers for workout titles, membership tiers, and hero metrics. On mobile viewports, `display-lg` scales down to `display-lg-mobile` (32px) to preserve screen real estate.
- **Body & UI:** Inter handles all multi-line copy, exercise instructions, and dashboard tables. Use `tabular-nums` on all numeric readouts (weights, reps, timers, heart rate, and pricing) so columns align cleanly during live tracking.
- **Labels:** Uppercase or semibold `label-md` and `label-sm` styles with slight positive tracking are used for category tags, muscle group badges, and form field labels.

## Layout & Spacing

The design system uses a **12-column fluid grid** on desktop and tablet viewports, collapsing to a **4-column fluid grid** on mobile. Content stretches cleanly within a maximum container width of `1280px` on large screens, centered with balanced outer margins.

- **Breakpoints:**
  - **Mobile (`< 640px`):** 4 columns, `1rem` gutters, `1rem` outer margins. Cards stack vertically in single-column flows.
  - **Tablet (`640px – 1024px`):** 8 columns, `1rem` gutters, `1.5rem` outer margins. Workout cards and class schedules arrange in 2-column grids.
  - **Desktop (`> 1024px`):** 12 columns, `1.5rem` gutters, `2rem` outer margins. Dashboards utilize asymmetric splits (e.g., 8-column primary workout view paired with a 4-column summary or timer rail).
- **Spacing Rhythm:** Built on a strict `0.25rem` (4px) base unit. Use `space-xs` and `space-sm` for tight internal groupings (icon-to-label gaps, badge padding), `space-md` for standard card padding and form field gaps, and `space-lg` to `space-xl` for separating distinct dashboard sections.

## Elevation & Depth

Hierarchy is established primarily through **tonal surface layering** paired with **low-contrast 1px borders** (`#353D3B`), rather than heavy drop shadows or translucent blurs.

- **Surface Tiers:**
  - **Level 0 (Canvas):** `#15191A` base background.
  - **Level 1 (Secondary / Navigation):** `#1D2323` for sidebars, sticky headers, and recessed input wells.
  - **Level 2 (Cards & Interactive Tiles):** `#252C2B` with a crisp `1px solid #353D3B` border.
  - **Level 3 (Modals, Popovers & Drawers):** `#252C2B` with a `1px solid #353D3B` border and a subtle, diffused ambient shadow (`0 12px 32px rgba(0, 0, 0, 0.45)`) to separate floating overlays from the underlying workout canvas.

Interactive cards may subtly brighten their border to `#A5ADA8` or `#C7F36B` on hover/focus without adding glow effects.

## Shapes

The design system uses a **Rounded** (`0.5rem` / `8px` base) shape language that feels modern, athletic, and approachable while maintaining structural discipline.

- **Base (`0.5rem`):** Applied to buttons, input fields, dropdowns, and compact action tiles.
- **Large (`1rem`):** Applied to workout cards, membership plan containers, and modal dialogs.
- **Full / Pill (`9999px`):** Reserved exclusively for status chips, muscle-group filter pills, and toggle switches.

## Components

All components adhere to high-contrast dark-mode legibility, 1px `#353D3B` structural borders, and `#C7F36B` active states.

- **Buttons:**
  - **Primary:** Solid `#C7F36B` background, `#15191A` bold text (`label-lg`), `0.5rem` radius, `0.75rem 1.25rem` padding. Hover darkens slightly to `#B5E058`.
  - **Secondary:** `#1D2323` or transparent background, `1px solid #353D3B` border, `#F4F4EF` text. Hover shifts background to `#252C2B` and border to `#A5ADA8`.
  - **Destructive:** Transparent or `#1D2323` background with `#FF6868` text and `1px solid #FF6868` border.
- **Cards:** `#252C2B` background, `1px solid #353D3B` border, `1rem` radius, `1.5rem` internal padding. Selected or active workout cards use a `1px solid #C7F36B` border.
- **Chips & Filter Pills:** Pill-shaped (`9999px`), `#1D2323` background with `1px solid #353D3B` border and `#A5ADA8` text. Selected chips switch to `#C7F36B` background with `#15191A` bold text.
- **Input Fields:** `#1D2323` background, `1px solid #353D3B` border, `0.5rem` radius, `#F4F4EF` input text, `#A5ADA8` placeholder. Focus state transitions border to `#C7F36B`. Error state uses `#FF6868` border and helper text.
- **Checkboxes & Radio Buttons:** `1px solid #353D3B` border on `#1D2323` fill. Checked state fills with `#C7F36B` and renders a `#15191A` checkmark or inner dot.
- **Lists (Workout & Exercise Rows):** Separated by `1px solid #353D3B` hairlines on `#15191A` or `#252C2B` surfaces, with `space-md` vertical padding and right-aligned tabular metrics (sets, reps, weight).
- **Workout Progress & Rest Timers:** Linear progress bars use a `#1D2323` track with a `#C7F36B` fill. Rest timers use `Space Grotesk` bold tabular numerals with `#F5BE61` warning states in the final 5 seconds.