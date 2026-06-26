# HeroSection Specification

## Overview
- **Target file:** `src/components/HeroSection.tsx`
- **Screenshot:** `docs/design-references/desktop-fullpage.png` (hero area)
- **Interaction model:** Static with video embed (click to play) + CTA button link

## DOM Structure
```
<section class="hero" position:relative overflow:hidden z-index:1 padding:80px 0 24px>
  <div class="hero__glow" position:absolute>  (radial gradient glow, decorative)
  <div class="container" max-width:860px position:relative z-index:2>
    <h1 class="hero__headline">
      "The Exact Blueprint" <br>
      "That Turns " <span class="accent">£500</span> <br>
      "Into " <span class="accent">£10,000/Month</span> <br>
      "Reselling Clothes"
    </h1>
    <div class="hero__sub-badge">
      "Watch the video below to learn how"
      <span class="rec-dot">  (red pulsing dot)
    </div>
    <div class="video-wrap video-wrap--wistia">
      <wistia-player> (Wistia video embed)
    </div>
    <a class="btn btn--hero" href="...">GET STARTED NOW</a>
  </div>
</section>
```

## Computed Styles

### section.hero
- position: relative
- overflow: hidden
- zIndex: 1
- padding: 80px 0 24px
- backgroundColor: transparent

### div.hero__glow
- position: absolute
- width: 1200px, height: 900px
- top: -240px, right: -950px, left: 250px
- transform: translateX(-600px)
- zIndex: 0
- background: radial-gradient(at 50% 18%, rgba(255,255,255,0.18) 0%, rgba(255,255,255,0.1) 20%, rgba(255,255,255,0.04) 40%, rgba(255,255,255,0.016) 55%, rgba(255,255,255,0.004) 65%, rgba(0,0,0,0) 75%)

### div.container (hero inner)
- maxWidth: 860px
- padding: 0 25px
- position: relative
- zIndex: 2

### h1.hero__headline
- fontFamily: Inter, "SF Pro Display", -apple-system, system-ui, sans-serif
- fontSize: 33.6px
- fontWeight: 900
- lineHeight: 36.288px (1.08)
- letterSpacing: -1.176px
- color: rgb(255, 255, 255)
- maxWidth: 780px
- position: relative
- zIndex: 2

### span.accent (gold gradient text on £500 and £10,000/Month)
- display: inline
- fontSize: 38.64px (15% larger than surrounding text)
- fontWeight: 900
- lineHeight: 41.7312px
- background: linear-gradient(160deg, #ffe580 0%, #f0a500 55%, #ffd040 100%)
- -webkit-background-clip: text
- -webkit-text-fill-color: transparent
- color: transparent (via background-clip)

### div.hero__sub-badge
- display: inline-block
- fontSize: 10.4px
- fontWeight: 500
- lineHeight: 16.64px
- letterSpacing: 0.624px
- color: rgba(255, 255, 255, 0.65)
- backgroundColor: rgba(255, 255, 255, 0.04)
- padding: 4px 10px
- marginTop: 14px
- borderRadius: 999px (pill shape)
- border: 1px solid rgba(255, 255, 255, 0.12)

### span.rec-dot
- display: inline-block
- width: 6px, height: 6px
- backgroundColor: rgb(255, 59, 59)
- borderRadius: 50%
- marginLeft: 6px
- position: relative, top: -1px
- animation: rec-pulse (opacity + box-shadow pulse, ~1.5s cycle)

### div.video-wrap--wistia
- backgroundColor: rgb(10, 10, 10)
- borderRadius: 18px (--radius-lg)
- border: 1px solid rgba(255, 255, 255, 0.07)
- marginTop: 40px
- maxWidth: 760px
- width: 100%
- aspect-ratio: 16/9
- overflow: hidden
- position: relative

### a.btn.btn--hero (CTA button)
- display: inline-block
- background: linear-gradient(135deg, #f5c842 0%, #d4920a 100%)
- color: rgb(0, 0, 0)
- fontSize: 14.4px
- fontWeight: 800
- letterSpacing: 1.152px
- textTransform: uppercase
- padding: 18px 36px
- borderRadius: 8px
- marginTop: 28px
- marginBottom: 24px
- border: 1px solid rgba(255, 220, 100, 0.6)
- boxShadow: 0 0 18px rgba(245,200,66,0.40), 0 8px 24px rgba(245,200,66,0.28), inset 0 1px 0 rgba(255,255,255,0.25)
- animation: btn-pulse 2s ease-in-out infinite
- transition: 0.18s (all)
- cursor: pointer
- position: relative, zIndex: 2

## States & Behaviors

### CTA Button hover
- transform: scale(1.03)
- transition: 0.18s

### rec-dot animation (rec-pulse)
- 0%,100%: opacity: 1, box-shadow: 0 0 6px rgba(255,59,59,0.8)
- 50%: opacity: 0.4, box-shadow: 0 0 3px rgba(255,59,59,0.4)

### btn-pulse animation
- 0%: box-shadow: 0 0 18px rgba(245,200,66,0.40), 0 8px 24px rgba(245,200,66,0.28), inset 0 1px 0 rgba(255,255,255,0.25)
- 50%: box-shadow: 0 0 28px rgba(245,200,66,0.62), 0 10px 32px rgba(245,200,66,0.38), inset 0 1px 0 rgba(255,255,255,0.25)

### Wistia Video
- Embedded via Wistia player (wistia-player web component or iframe fallback)
- For clone: use a placeholder image with play button since the Wistia embed requires external JS
- Use the downloaded thumbnail: `public/images/wistia-thumbnail.webp`
- The embed is optional — for the clone, a styled video placeholder with CTA button works

## Assets
- Video thumbnail: `public/images/wistia-thumbnail.webp`

## Text Content (verbatim)
- H1: "The Exact Blueprint That Turns £500 Into £10,000/Month Reselling Clothes"
- Sub-badge: "Watch the video below to learn how"
- CTA: "GET STARTED NOW"
- CTA URL: "https://whop.com/jacob-resells/reselling-mastery1/"

## Responsive Behavior
- **Desktop (1440px):** Full layout, headline max-width 780px
- **Mobile (390px):** 
  - Headline fontSize reduces (likely ~24-28px)
  - Padding reduces
  - CTA button full-width
  - Video aspect-ratio maintained
