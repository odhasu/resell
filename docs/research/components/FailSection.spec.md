# FailSection Specification

## Overview
- **Target file:** `src/components/FailSection.tsx`
- **Screenshot:** `docs/design-references/desktop-fullpage.png` (failure reasons area)
- **Interaction model:** Static with fade-in reveal

## DOM Structure
```
<section class="fail fade-in" padding:48px 0 28px>
  <div class="container" max-width:860px>
    <h2 class="section-heading">Why Most Resellers Fail</h2>
    <div class="fail-grid" display:grid gap:10px>
      <div class="fail-card">  (×3)
        <div class="fail-card__icon">❌</div>
        <h3> title </h3>
        <p> description </p>
      </div>
    </div>
  </div>
</section>
```

## Computed Styles

### section.fail
- padding: 48px 0 28px

### h2
- fontFamily: Inter, sans-serif
- fontSize: 28px
- fontWeight: 900
- color: rgb(255, 255, 255)

### div.fail-grid
- display: grid
- gap: 10px
- gridTemplateColumns: 1fr (mobile) / 2-3 columns (desktop)

### div.fail-card
- backgroundColor: rgb(14, 14, 14) (--bg-card)
- borderRadius: 14px
- border: 1px solid rgba(255, 255, 255, 0.07)
- padding: 22px 20px (matches module-card)

### div.fail-card__icon
- fontSize: 18.4px (❌ emoji)

### h3 (fail-card)
- fontFamily: Inter, sans-serif
- fontSize: 14.4px
- fontWeight: 700
- color: rgb(255, 255, 255)

### p (fail-card)
- fontFamily: Inter, sans-serif
- fontSize: 13.2px
- lineHeight: 21.12px
- color: rgb(102, 102, 102) (--text-muted)

## States & Behaviors

### Hover (fail-card)
- Background changes from #0e0e0e to #131313
- Border-color subtle brighten
- transition: 0.25s

## Assets
- Icons are emoji (❌), not SVG

## Text Content (verbatim)
- Section heading: "Why Most Resellers Fail"

3 failure cards:
1. ❌ "Buying The Wrong Stock" — "They buy whatever "looks good" instead of understanding demand, margins, and what actually sells quickly."
2. ❌ "No Supplier Relationships" — "Stuck buying from the wrong suppliers who overcharge for poor quality items."
3. ❌ "Terrible Photos & Pricing" — "Rubbish photos, missing details, wrong pricing — their items sit for weeks with no views or offers."

## Responsive Behavior
- **Desktop (1440px):** 3-column grid
- **Tablet (768px):** 2-column grid
- **Mobile (390px):** Single column
