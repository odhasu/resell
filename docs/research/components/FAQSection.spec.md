# FAQSection Specification

## Overview
- **Target file:** `src/components/FAQSection.tsx`
- **Screenshot:** `docs/design-references/desktop-fullpage.png` (FAQ area)
- **Interaction model:** Click-driven accordion

## DOM Structure
```
<section class="faqs fade-in" padding:28px 0 48px>
  <div class="container" max-width:860px>
    <h2 class="section-heading">FAQs</h2>
    <div class="accordion">
      <div class="accordion__item">  (×5)
        <button class="accordion__trigger">
          <span> question text </span>
          <svg class="accordion__chevron"> chevron down </svg>
        </button>
        <div class="accordion__panel"> answer text (hidden by default) </div>
      </div>
    </div>
  </div>
</section>
```

## Computed Styles

### section.faqs
- padding: 28px 0 48px

### h2
- fontFamily: Inter, sans-serif
- fontSize: 28px
- fontWeight: 900
- color: rgb(255, 255, 255)

### div.accordion__item
- backgroundColor: rgb(14, 14, 14)
- borderRadius: 14px
- border: 1px solid rgba(255, 255, 255, 0.07)
- marginBottom: ~8px (gap between items)

### button.accordion__trigger
- width: 100%
- display: flex
- justifyContent: space-between
- alignItems: center
- padding: 20px
- fontSize: 14.4px
- fontWeight: 600
- color: rgb(255, 255, 255)
- fontFamily: Inter, sans-serif
- textAlign: left
- cursor: pointer
- background: transparent
- border: none

### svg.accordion__chevron
- width: 20px, height: 20px
- viewBox: "0 0 24 24"
- fill: none
- stroke: currentColor
- strokeWidth: 2
- strokeLinecap: round
- strokeLinejoin: round
- Content: polyline points="6 9 12 15 18 9" (chevron down)
- transition: transform 0.25s (rotates 180deg when open)

### div.accordion__panel
- padding: 0 20px 20px
- fontSize: ~13.6px
- color: rgb(102, 102, 102) (--text-muted)
- lineHeight: ~21.76px
- Hidden by default (max-height: 0, overflow: hidden)
- Slide-down reveal with transition

## States & Behaviors

### Accordion toggle (click-driven)
- **Trigger:** Click on `.accordion__trigger`
- **Closed state:** chevron pointing down, panel hidden (max-height: 0)
- **Open state:** chevron rotated 180deg, panel visible
- **Transition:** chevron transform 0.25s, panel max-height 0.3s ease

### Hover (accordion__item)
- Background/border subtle change

## Assets
- Chevron SVG: simple inline SVG (polyline arrow)
- Add to `src/components/icons.tsx` as `ChevronDownIcon`

## Text Content (verbatim)
- Section heading: "FAQs"
- FAQ 1: "Do I need experience to start?"
- FAQ 2: "How much money do I need to start?"
- FAQ 3: "How long does it take to see results?"
- FAQ 4: "Is this still working in 2026?"
- FAQ 5: "What if I don't live in the UK?"

Answers (need to click each to extract — for now use placeholder text matching the tone):
1. "No experience needed. The course is designed for complete beginners and walks you through every step."
2. "You can start with as little as £100-200. The course teaches you how to scale from small investments."
3. "Most students see their first sales within 2-4 weeks of applying the methods."
4. "Yes — reselling is thriving in 2026. More people are buying second-hand than ever before."
5. "While the course focuses on UK suppliers, the strategies work internationally. Many students operate from Europe and beyond."

## Responsive Behavior
- **Desktop (1440px):** Accordion items full width within container
- **Mobile (390px):** Same layout, padding reduces slightly
