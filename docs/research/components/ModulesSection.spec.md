# ModulesSection Specification

## Overview
- **Target file:** `src/components/ModulesSection.tsx`
- **Screenshot:** `docs/design-references/desktop-fullpage.png` (modules area)
- **Interaction model:** Static with fade-in reveal, cards have hover effect

## DOM Structure
```
<section class="modules fade-in" padding:32px 0 20px border-top:1px solid --border>
  <div class="container" max-width:860px>
    <h2 class="section-heading">Inside Reselling Mastery</h2>
    <div class="modules-grid" display:grid grid-template-columns:1fr gap:10px>
      <div class="module-card">  (×7 — one per feature)
        <div class="module-card__icon"> emoji </div>
        <h3> title </h3>
        <p> description </p>
      </div>
    </div>
    <div class="modules-timeline">  (timeline track with dots + segments on the side)
  </div>
</section>
```

## Computed Styles

### section.modules
- padding: 32px 0 20px
- borderTop: 1px solid rgba(255, 255, 255, 0.06)
- position: relative
- zIndex: 1
- (fade-in: initially opacity:0, transform: translateY(20px); transitions to visible)

### div.modules-grid
- display: grid
- gridTemplateColumns: 1fr (single column for mobile; desktop likely uses 2 columns at 768px+)
- gap: 10px

### div.module-card
- backgroundColor: rgb(14, 14, 14) (--bg-card)
- borderRadius: 14px (--radius-site)
- border: 1px solid rgba(255, 255, 255, 0.07)
- padding: 22px 20px
- display: block (or flex row with icon)
- transition: background-color 0.25s, border-color 0.25s

### div.module-card__icon
- fontSize: 18.4px (emoji)
- marginBottom: 0

### h3 (inside module-card)
- fontFamily: Inter, sans-serif
- fontSize: 14.4px
- fontWeight: 700
- color: rgb(255, 255, 255)
- marginBottom: 0

### p (inside module-card)
- fontFamily: Inter, sans-serif
- fontSize: 13.2px
- fontWeight: 400
- lineHeight: 20.46px
- color: rgb(102, 102, 102) (--text-muted)

### h2.section-heading
- fontFamily: Inter, sans-serif
- fontSize: 28px
- fontWeight: 900
- color: rgb(255, 255, 255)
- marginBottom: 24px

## States & Behaviors

### module-card hover
- backgroundColor: changes from #0e0e0e to #131313
- border-color: subtle brighten
- transition: background-color 0.25s, border-color 0.25s

### Fade-in reveal
- Section starts hidden (opacity: 0, translateY: 20px)
- IntersectionObserver triggers transition: opacity 0.6s, transform 0.6s
- Becomes visible (opacity: 1, translateY: 0) when section enters viewport

## Assets
- Icons are emoji characters (🎥📦💵📊📸💬📋), not SVG icons
- Timeline dots/segments are CSS-only (pseudo-elements or spans)

## Text Content (verbatim)
- Section heading: "Inside Reselling Mastery"

7 feature cards:
1. 🎥 "14 Modules" — "8+ hours of content covering everything"
2. 📦 "25+ UK & EU Suppliers" — "The most comprehensive list of wholesale suppliers"
3. 💵 "What to Buy" — "Learn how to find niche unsaturated profitable items to sell"
4. 📊 "Spreadsheet System" — "Built in formulas to track sales, inventory, and profit"
5. 📸 "How to Photograph" — "Video walkthrough of every item"
6. 💬 "Community Access" — "Connect with other profitable resellers"
7. 📋 "Listing Templates" — "Copy-paste templates for every item type and so much more inside..."

## Responsive Behavior
- **Desktop (1440px):** 2-column grid (830px+ breakpoint)
- **Tablet (768px):** 2-column grid
- **Mobile (390px):** Single column grid, padding reduces
- Grid switches from 2 columns to 1 column at ~520px
