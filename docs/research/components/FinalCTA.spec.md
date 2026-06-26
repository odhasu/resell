# FinalCTA Specification

## Overview
- **Target file:** `src/components/FinalCTA.tsx`
- **Screenshot:** `docs/design-references/desktop-fullpage.png` (bottom CTA area)
- **Interaction model:** Static with fade-in reveal, button has pulse animation

## DOM Structure
```
<section class="final-cta fade-in" padding:48px 0 text-align:center>
  <div class="final-cta__glow"> radial gradient decorative glow </div>
  <div class="container" max-width:860px>
    <h2 class="final-cta__heading">
      "Start " <span class="today-accent">Today</span>
    </h2>
    <p> description text </p>
    <a class="btn" href="...">GET STARTED NOW</a>
  </div>
</section>
```

## Computed Styles

### section.final-cta
- padding: 48px 0
- textAlign: center
- position: relative
- overflow: hidden (for glow containment)

### div.final-cta__glow
- position: absolute
- background: radial-gradient(rgba(255, 255, 255, 0.04) 0%, rgba(0, 0, 0, 0) 60%)
- decorative background glow

### h2.final-cta__heading
- fontFamily: Inter, sans-serif
- fontSize: 35.2px
- fontWeight: 900
- color: rgb(255, 255, 255)

### span.today-accent
- Gold gradient text (same as hero accent spans)
- background: linear-gradient(160deg, #ffe580 0%, #f0a500 55%, #ffd040 100%)
- -webkit-background-clip: text

### p
- fontFamily: Inter, sans-serif
- fontSize: 15.2px
- lineHeight: 25.84px
- color: rgb(102, 102, 102) (--text-muted)
- marginTop: ~16px

### a.btn
- display: inline-block
- background: linear-gradient(135deg, #f5c842 0%, #d4920a 100%)
- color: rgb(0, 0, 0)
- fontSize: 14.4px
- fontWeight: 800
- letterSpacing: 1.152px
- textTransform: uppercase
- padding: 18px 36px
- borderRadius: 8px
- marginTop: ~28px
- border: 1px solid rgba(255, 220, 100, 0.6)
- animation: btn-pulse 2s ease-in-out infinite
- transition: 0.18s

## States & Behaviors

### Button hover
- transform: scale(1.03)

### btn-pulse
- Same pulse animation as all CTA buttons

### Fade-in
- Section fades in when scrolled into view

## Assets
- None (text + CSS glow only)

## Text Content (verbatim)
- Heading: "Start Today"
- Where "Today" has the gold gradient accent
- Paragraph: "Get instant access to all 14 modules, templates, supplier lists, and community."
- Sub-text: "One-time payment. Lifetime access."
- Button: "GET STARTED NOW"
- URL: "https://whop.com/jacob-resells/reselling-mastery1/"

## Responsive Behavior
- **Desktop (1440px):** Centered text, large heading
- **Mobile (390px):** Heading reduces in size, button full-width
