---
name: Focused Note Pin
colors:
  surface: '#f7f9fb'
  surface-dim: '#d8dadc'
  surface-bright: '#f7f9fb'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f2f4f6'
  surface-container: '#eceef0'
  surface-container-high: '#e6e8ea'
  surface-container-highest: '#e0e3e5'
  on-surface: '#191c1e'
  on-surface-variant: '#464553'
  inverse-surface: '#2d3133'
  inverse-on-surface: '#eff1f3'
  outline: '#777584'
  outline-variant: '#c8c4d5'
  surface-tint: '#544fc0'
  primary: '#1f108e'
  on-primary: '#ffffff'
  primary-container: '#3730a3'
  on-primary-container: '#a9a7ff'
  inverse-primary: '#c3c0ff'
  secondary: '#505f76'
  on-secondary: '#ffffff'
  secondary-container: '#d0e1fb'
  on-secondary-container: '#54647a'
  tertiary: '#511c00'
  on-tertiary: '#ffffff'
  tertiary-container: '#752c00'
  on-tertiary-container: '#fe9562'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#e2dfff'
  primary-fixed-dim: '#c3c0ff'
  on-primary-fixed: '#0f0069'
  on-primary-fixed-variant: '#3b35a7'
  secondary-fixed: '#d3e4fe'
  secondary-fixed-dim: '#b7c8e1'
  on-secondary-fixed: '#0b1c30'
  on-secondary-fixed-variant: '#38485d'
  tertiary-fixed: '#ffdbcc'
  tertiary-fixed-dim: '#ffb694'
  on-tertiary-fixed: '#351000'
  on-tertiary-fixed-variant: '#7a3003'
  background: '#f7f9fb'
  on-background: '#191c1e'
  surface-variant: '#e0e3e5'
typography:
  headline-lg:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
    letterSpacing: -0.02em
  headline-md:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '600'
    lineHeight: 24px
    letterSpacing: -0.01em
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
    fontSize: 13px
    fontWeight: '400'
    lineHeight: 18px
  label-md:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '500'
    lineHeight: 16px
    letterSpacing: 0.05em
  code:
    fontFamily: monospace
    fontSize: 13px
    fontWeight: '400'
    lineHeight: 18px
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  base: 4px
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 32px
  gutter: 16px
  margin: 24px
---

## Brand & Style
The brand personality is utilitarian, disciplined, and quiet. It is designed for high-performance individuals who require a workspace that fades into the background, allowing the content to remain the sole focus. The design style is **Corporate / Modern** with a lean toward **Minimalism**, emphasizing structural integrity and functional clarity over decorative elements.

The goal is to achieve a "Dense but Calm" aesthetic. This is realized through rigorous alignment, a restrained color palette, and high-quality typography. The UI should evoke a sense of organized professional space, similar to a high-end physical stationery set or a well-architected developer tool.

## Colors
The palette is intentionally muted to reduce cognitive load. The primary background uses a clean white, while secondary surfaces and sidebars utilize a soft neutral (`#F8FAFC`) to create subtle containment. 

- **Primary (Indigo-800):** Reserved strictly for primary calls to action, active states, and essential focal points.
- **Secondary (Slate-500):** Used for metadata, icons, and secondary text to maintain hierarchy without clutter.
- **Neutral/Border:** A consistent light grey (`#E2E8F0`) is used for all structural divisions, ensuring that "density" feels organized rather than cramped.
- **Semantic Colors:** Success and error states use high-clarity green and red, but are applied only to small indicators or thin borders to prevent visual alarm.

## Typography
The system relies on **Inter** for its exceptional legibility at small sizes and its neutral, systematic feel. 

Hierarchy is established through weight and color rather than dramatic size changes. This maintains the "dense" requirement by allowing more information to fit on screen while remaining perfectly readable.
- **Headlines:** Use a tighter letter-spacing and semi-bold weights to anchor sections.
- **Body Text:** The 14px size is the workhorse of the application, providing the optimal balance of density and comfort.
- **Labels:** Small, uppercase labels with increased tracking are used for metadata headers and category tags.

## Layout & Spacing
The layout follows a **Fixed Grid** philosophy for the main content area to prevent line lengths from becoming unreadable on ultra-wide monitors, while the sidebars remain fluid.

A strict **4px/8px grid** governs all spatial relationships. 
- **Density:** Use 8px (sm) for internal component padding and 16px (md) for spacing between related elements.
- **Desktop:** A three-pane architecture is recommended: Navigation (narrow), List/Filter (medium), and Workspace (wide).
- **Reflow:** On smaller desktop widths, the navigation collapses to icons, and the List/Filter pane can be toggled to maximize the workspace.

## Elevation & Depth
This design system rejects heavy shadows in favor of **Low-Contrast Outlines** and **Tonal Layers**. Depth is communicated through structural layering rather than physical simulation.

- **Level 0 (Background):** `#F8FAFC` (Neutral).
- **Level 1 (Cards/Work Area):** `#FFFFFF` with a 1px solid `#E2E8F0` border.
- **Level 2 (Popovers/Modals):** White background with a very subtle, tight ambient shadow (0px 4px 12px rgba(0,0,0,0.05)) to distinguish overlaying elements.

Avoid any use of blurs or gradients. Clarity and sharp edges define the hierarchy.

## Shapes
The shape language is **Soft** but disciplined. A subtle 0.25rem (4px) corner radius is applied to buttons, input fields, and cards. This small radius takes the "edge" off the industrial look without sacrificing the professional, grid-aligned feel of the system. 

Interactive elements like checkboxes retain this small radius, while "pills" are used exclusively for status chips to provide a distinct visual contrast from functional buttons.

## Components
- **Buttons:** Primary buttons use the Indigo accent with white text. Secondary buttons use a white background with a light border and slate text. No gradients; use flat color changes for hover states.
- **Input Fields:** Use a 1px border. Focus states are indicated by a 1px Indigo border and a subtle 2px soft indigo outer glow (ring).
- **Data Tables:** High density. Use 8px vertical padding for rows. Header cells should have a subtle neutral background (`#F8FAFC`) and use the `label-md` type style.
- **Chips/Tags:** Small, rectangular with slightly rounded corners (2px). Use low-saturation background tints for categories (e.g., light blue background with dark blue text).
- **Lists:** Use subtle dividers (1px) between items. The active/selected item should be indicated by a 3px vertical Indigo line on the left edge rather than a full background color change.
- **Status Indicators:** Use a simple colored dot (8px) next to text for status (e.g., Green for "Synced", Amber for "Syncing").