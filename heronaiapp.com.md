# Design Map

## Spacing Scale
4px, 8px, 16px, 24px, 32px, 48px, 64px, 96px (base unit: 8px)

## Font Hierarchy
- Hero: 64px / 700 / BT Grotesk (uppercase, -0.03em tracking, 0.95 line-height)
- H1: 48px / 700 / BT Grotesk
- H2: 36px / 600 / BT Grotesk
- Body: 16px / 400 / BT Grotesk (1.5 line-height)
- Labels & Coordinates: 12px / 500 / Geist Mono (uppercase, bracketed `[01]`)

## Color Palette
- Background (Drafting Paper): `#F4F3EF`
- Surface (Alert / Card Fill): `#FFFFFF`
- Text Primary (Charcoal Ink): `#282828`
- Text Secondary (Warm Slate): `#72726F`
- Border / Grid Rule: `#B3B3AF`
- Accent (Redline Vermilion): `#FA3600`

## Image Ratios
- Hero Elevation: 16:9
- Feature / Floor Plan: 4:3
- Team / Role Cards: 3:4

## Component Tokens
- Border Radius: `0px`
- Box Shadow: `none`
- Grid: `1440px` max-width, 12 columns, `0px` gutter, `1px solid #B3B3AF` cell dividers

---

# Taste DNA

### Drafting Sheet Grid Over Card Containers
- **Trigger**: When structuring multi-section marketing and product content
- **Decision**: Chose zero-gap 1px #B3B3AF bordered cells with corner + crosshairs over floating rounded cards
- **Reason**: Architects read specifications inside ruled title blocks and drawing sheets; continuous grid hairlines turn the whole viewport into one physical sheet rather than stacked web boxes.
- **Evidence**: 0px border-radius across all containers, 0px grid gutter with 1px #B3B3AF dividers, perimeter ruler ticks and + registration marks

### Alert-Only Vermilion Signal
- **Trigger**: When picking an accent budget for interactive triggers and AI findings
- **Decision**: Chose reserving #FA3600 strictly for active issues, selection marquee, cursor, and primary CONTACT US button over spreading brand color across headings and backgrounds
- **Reason**: In drawing redlines, red marks only what requires immediate action; keeping 95% of the sheet in #F4F3EF paper and #282828 charcoal makes every interactive finding read immediately.
- **Evidence**: #F4F3EF paper base, #282828 ink, #FA3600 confined to violation cards, cursor, loading rule, and CTA

### Zero-Easing Tool Physics
- **Trigger**: When implementing the cursor crosshair and drag-to-select inspection box
- **Decision**: Chose direct 1:1 pointer tracking for the drag marquee over spring-eased motion
- **Reason**: Heavy easing makes a selection box feel like decorative animation, whereas instant coordinate response makes the webpage behave like CAD drafting software.
- **Evidence**: live X/Y pixel readout beside crosshair, 2px drag threshold with immediate rectangular bounds

### Restraint: Flat 0px Elevation
- **Trigger**: When separating foreground overlays, violation alerts, and grid panels
- **Decision**: Chose flat planes bounded by 1px solid borders and no box-shadows over drop-shadow depth
- **Reason**: Physical drafting paper has no drop shadows; eliminating shadows preserves the ink-on-paper flatness across both static sections and interactive popovers.
- **Evidence**: shadows: none, radius: 0px, solid #FA3600 or #B3B3AF 1px borders
