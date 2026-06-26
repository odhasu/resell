# MidCTA Specification

## Overview
- **Target file:** `src/components/MidCTA.tsx`
- **Screenshot:** `docs/design-references/desktop-fullpage.png` (mid-page CTA)
- **Interaction model:** Static with fade-in reveal, button has pulse animation

## DOM Structure
```
<div class="mid-cta fade-in" text-align:center>
  <a class="btn" href="...">GET STARTED NOW</a>
</div>
```

## Computed Styles

### div.mid-cta
- textAlign: center
- padding: ~40px 0 (or similar vertical spacing)

### a.btn (same gold style as hero CTA)
- display: inline-block
- background: linear-gradient(135deg, #f5c842 0%, #d4920a 100%)
- color: rgb(0, 0, 0)
- fontSize: 14.4px
- fontWeight: 800
- letterSpacing: 1.152px
- textTransform: uppercase
- padding: 18px 36px
- borderRadius: 8px
- border: 1px solid rgba(255, 220, 100, 0.6)
- animation: btn-pulse 2s ease-in-out infinite
- transition: 0.18s
- cursor: pointer

## States & Behaviors

### Button hover
- transform: scale(1.03)
- enhanced glow

### btn-pulse animation
- Box-shadow pulses between two intensity levels

## Assets
- None (text button only)

## Text Content
- Button: "GET STARTED NOW"
- URL: "https://whop.com/jacob-resells/reselling-mastery1/"

## Responsive Behavior
- **Desktop:** Centered button
- **Mobile:** Button full-width (or near full-width)
