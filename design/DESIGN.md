# Design System Strategy: Rolling Stock Solutions

## 1. Overview & Creative North Star: "The Kinetic Blueprint"

This design system moves away from the static, heavy nature of traditional industrial design. Our Creative North Star is **"The Kinetic Blueprint."** We view the interface not as a collection of static boxes, but as a high-precision technical schematic in motion. 

By blending the structural authority of **Deep Industrial Navy** with the high-visibility energy of **Safety Orange**, we create a "Technical Editorial" aesthetic. We break the "template" look through **intentional asymmetry**: large-scale typographic headings may bleed off-grid, and technical line art should overlap container boundaries to suggest a world that is expansive and interconnected. This system is designed to feel like a high-end consultancy portfolio—authoritative, sleek, and technologically superior.

---

## 2. Colors: Tonal Depth & The "No-Line" Rule

Our palette is rooted in industrial utility but executed with luxury precision.

### Color Strategy
*   **The Navy Foundation (`primary` #021738):** Used for primary brand moments and deep backgrounds to establish "Consultancy Trust."
*   **Safety Vitality (`secondary` #a04100):** This is our "Action Color." Use it sparingly for high-intent CTAs and critical data points. It is the spark in the machine.
*   **The Steel Gradient:** Use `surface` through `surface-container-highest` to create a rhythmic flow of grey tones that mimic the brushed steel of rolling stock.

### The "No-Line" Rule
**Explicit Instruction:** Designers are prohibited from using 1px solid borders to define sections. Layout boundaries must be defined solely through background color shifts. For example, a `surface-container-low` section should sit directly against a `surface` background. If you feel the need for a line, use a margin instead.

### Glass & Gradient Rule
To move beyond "flat" industrial design, use **Glassmorphism** for floating navigation or overlay cards. Utilize semi-transparent versions of `surface` with a `20px backdrop-blur`. 
*   **Signature Texture:** For Hero backgrounds, apply a subtle linear gradient from `primary` (#021738) to `primary-container` (#1a2c4e) at a 135-degree angle. This adds "visual soul" and depth that a flat fill cannot achieve.

---

## 3. Typography: Authority in Motion

We use a high-contrast pairing to balance technical precision with human readability.

*   **Headings (Space Grotesk):** A tech-leaning, high-personality sans-serif. Use `display-lg` (3.5rem) for hero statements with tight letter-spacing (-0.02em) to mimic the bold branding found on locomotives.
*   **Body (Manrope):** A modern geometric sans-serif optimized for legibility. Its open apertures ensure that even dense technical consulting reports remain approachable.
*   **The Hierarchy Goal:** Use extreme scale shifts. A `display-md` headline paired directly with a `label-md` metadata tag creates an editorial "magazine" feel that feels more premium than standard web layouts.

---

## 4. Elevation & Depth: Tonal Layering

We do not use shadows to create "pop"; we use light and layers to create "presence."

*   **The Layering Principle:** Stacking is our primary tool for hierarchy. 
    *   *Level 0:* `surface` (The Base)
    *   *Level 1:* `surface-container-low` (Content Sections)
    *   *Level 2:* `surface-container-lowest` (Cards/Interaction Elements)
*   **Ambient Shadows:** If a floating element (like a modal) is required, use a shadow with a 40px blur, 0% spread, and an opacity of 6% using the `on-surface` color. It should feel like a soft glow, not a dark drop-shadow.
*   **The Ghost Border:** If accessibility requires a stroke (e.g., in a high-density data grid), use `outline-variant` at **15% opacity**. A visible, 100% opaque border is a failure of the layout's tonal balance.

---

## 5. Components: Industrial Precision

### Buttons
*   **Primary:** `secondary` (#a04100) fill with `on-secondary` (#ffffff) text. Shape: `md` (0.375rem). No shadow. On hover, transition to `secondary_container`.
*   **Tertiary:** `on-surface` text with no background. Use a `secondary` 2px underline that only spans 60% of the text width to create a "technical drawing" vibe.

### Input Fields
*   **Style:** Use the "Filled" variant using `surface-container-high`. 
*   **Focus State:** Instead of a thick border, use a 2px `secondary` (Orange) bottom-bar. This mimics a line on a blueprint.

### Cards & Data Lists
*   **Constraint:** **Strictly forbid divider lines.** 
*   **Implementation:** Separate list items using 16px of vertical whitespace or alternating `surface` and `surface-container-low` backgrounds.
*   **Technical Overlay:** Incorporate a subtle `secondary` color "corner bracket" (technical line art) in the top-right of featured cards to emphasize the "consultancy/engineering" precision.

### Custom Component: The "Blueprint Overlay"
For high-quality industrial imagery, apply a 20% opacity `primary` color wash. Overlay a `secondary` color technical line art (vector wireframe of a train wheel or rail) that partially bleeds off the edge of the image container.

---

## 6. Do’s and Don’ts

### Do:
*   **Use Asymmetric Grids:** Align text to the left, but allow imagery to span 60% of the right-side viewport.
*   **Embrace Whitespace:** Treat whitespace as a structural material, like steel. It provides the strength for the content to breathe.
*   **Color as Signal:** Only use Safety Orange (`secondary`) for things that require immediate action or represent moving parts.

### Don’t:
*   **Don't use standard icons:** Avoid generic, rounded "bubbly" icons. Use sharp-edged, technical, stroke-based icons (1.5px weight).
*   **Don't center-align everything:** Center alignment feels like a template. Keep it left-aligned for a sophisticated, "engineered" look.
*   **Don't use pure black:** Use `primary` (#021738) for your darkest tones to maintain the "Navy" brand sophistication.