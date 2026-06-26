# SiteHeader Specification

## Overview
- **Target file:** `src/components/SiteHeader.tsx`
- **Screenshot:** `docs/design-references/desktop-fullpage.png` (top portion)
- **Interaction model:** Static (fixed overlay, no scroll state change)

## DOM Structure
```
<header class="site-header" position:fixed z-index:100>
  <div class="container" max-width:860px padding:0 25px>
    <p class="brand-name">
      "RESELLING " <span class="brand-spark">✦</span> " MASTERY"
    </p>
  </div>
</header>
```

## Computed Styles

### header.site-header
- position: fixed
- top: 0, left: 0, right: 0
- zIndex: 100
- padding: 16px 0 20px
- backgroundColor: transparent (rgba(0,0,0,0))
- boxShadow: none (no scroll state change)
- backdropFilter: none
- borderBottom: none

### div.container
- maxWidth: 860px
- padding: 0 25px
- margin: 0 auto

### p.brand-name
- fontFamily: Didot, "Bodoni 72", "Hoefler Text", "Palatino Linotype", Palatino, Georgia, serif
- fontSize: 10.88px
- lineHeight: 17.408px
- letterSpacing: 2.3936px
- color: rgb(255, 255, 255)
- textTransform: uppercase
- opacity: 0.92
- display: block

### span.brand-spark
- display: inline-block
- fontSize: 8.16px (75% of parent)
- color: rgb(255, 255, 255)
- animation: spark-pulse (see globals.css)
  - opacity: 1 → 0.7 → 1
  - text-shadow: 0 0 6px rgba(255,255,255,0.95), 0 0 14px rgba(255,255,255,0.70), 0 0 30px rgba(255,255,255,0.40), 0 0 60px rgba(255,255,255,0.18)

## States & Behaviors
- **No scroll-triggered state change** — header stays transparent at all scroll positions
- spark-pulse animation runs continuously (~2s cycle)

## Assets
- No images or icons (text + CSS sparkle effect only)

## Text Content (verbatim)
- Brand name: "RESELLING ✦ MASTERY"

## Responsive Behavior
- **Desktop (1440px):** Centered within max-width 860px container
- **Mobile (390px):** Container padding reduces to 16px, brand-name text remains same size
