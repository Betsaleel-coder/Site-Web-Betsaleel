# Design System Specification: The Kinetic Luminescence

## 1. Overview & Creative North Star
**The Creative North Star: "The Digital Obsidian"**
This design system moves away from the static, "boxy" nature of traditional B2B platforms. It envisions the UI as a series of precision-cut obsidian layers suspended in a pressurized, technological void. By leaning into high-contrast editorial typography and glassmorphism, we create an environment that feels immersive and authoritative. We break the "template" look through **intentional asymmetry**—offsetting headline placements and using generous, irregular white space to guide the eye, rather than trapping content in rigid grids.

## 2. Colors & Surface Logic
The palette is rooted in deep space neutrals, punctuated by high-energy amber accents. It is designed to minimize eye strain while maximizing "premium" perception.

### The Color Palette
*   **Surface Core:** `surface` (#0f131d) / `surface_container_lowest` (#0a0e18).
*   **Primary Accent:** `primary` (#ffb688) and `primary_container` (#ff7f00). Use these for high-intent actions.
*   **Secondary Accent:** `secondary` (#ffba40). Reserved for highlight states and subtle brand moments.
*   **Neutral Text:** `on_surface` (#dfe2f1) for readability; `on_surface_variant` (#dfc0af) for metadata.

### The "No-Line" Rule
Prohibit the use of 1px solid borders for sectioning. Structural boundaries must be defined solely through background shifts. A `surface_container_low` section sitting on a `surface` background creates a sophisticated, "carved" look that 1px lines destroy.

### Surface Hierarchy & Nesting
Treat the UI as a physical stack. 
1.  **Level 0 (The Void):** `surface` (#0f131d).
2.  **Level 1 (The Base):** `surface_container_low`.
3.  **Level 2 (The Interactive):** `surface_container_high`.
Inner containers must always use a higher tier than their parent to define importance through "tonal lift."

### The Glass & Gradient Rule
Floating elements (Modals, Popovers, Navigation Bars) must utilize **Glassmorphism**.
*   **Specs:** `bg-white/5` with `backdrop-blur-md`.
*   **Signature Texture:** Apply a subtle linear gradient to main CTAs (from `primary_container` to `primary`) to provide a "lit from within" glow.

## 3. Typography: Editorial Authority
We pair the geometric precision of **Plus Jakarta Sans** with the functional clarity of **Inter**.

*   **Display (L/M/S):** Plus Jakarta Sans. Use for Hero statements. Set with tight letter-spacing (-0.02em) to feel "machined" and premium.
*   **Headlines (L/M/S):** Plus Jakarta Sans. These are your anchors. Use `primary_fixed` color for Headline-LG to break the monochrome monotony.
*   **Body (L/M/S):** Inter. Optimized for long-form B2B data. Always use `body-md` (0.875rem) as the standard for dashboard density.
*   **Labels:** Inter. Use `label-sm` (all caps, letter-spacing: 0.05em) for category tags to inject a technical, architectural feel.

## 4. Elevation & Depth
In this system, depth is felt, not seen. We ignore traditional drop shadows in favor of **Tonal Layering**.

*   **The Layering Principle:** Place a `surface_container_lowest` card on a `surface_container_low` section. This creates a "recessed" effect, making the card feel like a precise slot in a high-end dashboard.
*   **Ambient Shadows:** For floating elements (like dropdowns), use a shadow with a 40px blur, 0% spread, and 6% opacity. The shadow color should be `surface_container_highest` (#313540), not black, to ensure it feels like a natural light occlusion.
*   **The "Ghost Border" Fallback:** If a container requires a border for accessibility, use the `outline_variant` token (#584235) at **15% opacity**. This creates a "whisper" of a line that suggests a boundary without creating a visual cage.

## 5. Components

### Buttons
*   **Primary:** Gradient from `primary_container` to `primary`. Roundedness: `md` (0.375rem). No border.
*   **Secondary:** Glass effect (`bg-white/5`, `backdrop-blur`). Ghost Border (15% opacity).
*   **Tertiary:** Ghost button. Only `on_surface` text. On hover: `surface_container_highest` background.

### Cards & Lists
*   **Constraint:** Forbid the use of horizontal divider lines.
*   **Implementation:** Separate list items using `8px` of vertical white space (Spacing: 2) or by alternating background tints between `surface_container_low` and `surface_container`.

### Input Fields
*   **State:** Default state is `surface_container_highest` with a `none` border.
*   **Focus State:** Transition the "Ghost Border" to 100% opacity `primary` color with a subtle 4px outer glow.

### Signature Component: The "Data Glass"
For B2B metrics, use a `surface_container_low` card with a `border-t-1` ghost border and a `backdrop-blur-xl`. This creates a premium "head-up display" (HUD) feel for critical data.

## 6. Do's and Don'ts

### Do
*   **Do** use asymmetrical margins (e.g., 64px left, 48px right) for editorial layouts.
*   **Do** use `primary_fixed_dim` for sub-headers to create a sophisticated tonal contrast.
*   **Do** ensure all transitions are `300ms cubic-bezier(0.4, 0, 0.2, 1)` for a smooth, high-end feel.

### Don't
*   **Don't** use pure black (#000000) or pure white (#FFFFFF). Use the provided surface and text tokens.
*   **Don't** use 100% opaque borders to separate sections. Use background tonal shifts.
*   **Don't** crowd the interface. If a layout feels "busy," increase the spacing scale by one increment (e.g., from `spacing-6` to `spacing-8`).