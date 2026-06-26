# Page Topology — mastery.jacobresells.com

## Overall Layout
- Single-page dark-theme marketing/landing page
- Max content width: 860px (--max-w)
- Background: #060606 (--bg)
- Text: #ffffff (--text)
- Smooth scroll on `<html>` (`scroll-behavior: smooth`)
- No smooth scroll library (no Lenis, no Locomotive Scroll)
- Sections have `fade-in` class — scroll-triggered reveal via CSS animation + IntersectionObserver

## Z-Index Layers (low to high)
1. Body noise texture overlay (`body::before`, fixed, z-index: 9999, pointer-events: none)
2. Page content flow (relative sections)
3. Fixed header (z-index: 100)

## Sections (top to bottom)

### 1. Site Header (`.site-header`)
- **Type:** Fixed overlay
- **Interaction:** Static (scroll position does NOT change appearance)
- **Position:** `fixed`, top: 0, left: 0, right: 0, z-index: 100
- **Content:** Brand name "RESELLING ✦ MASTERY" with sparkle animation
- **Background:** Transparent with gradient fade pseudo-elements

### 2. Hero Section (`.hero`)
- **Type:** Flow content
- **Interaction:** Static (fade-in on scroll reveal)
- **Content:** H1 headline, sub-badge with recording indicator, Wistia video embed, CTA button
- **Special:** Radial gradient glow effect (`.hero__glow`)

### 3. Credibility Bar (`.cred-bar`)
- **Type:** Flow content
- **Interaction:** Static (fade-in on scroll reveal)
- **Content:** Two proof blocks with stats + images

### 4. Inside Modules (`.modules`)
- **Type:** Flow content
- **Interaction:** Static (fade-in on scroll reveal), cards have hover effect
- **Content:** 7 feature cards in a grid with timeline track

### 5. Student Results (`.results`)
- **Type:** Flow content
- **Interaction:** Static (fade-in on scroll reveal)
- **Content:** YouTube embed, Theo testimonial (3 images), Elliot testimonial (2 images), More Results (2 autoplay MP4 videos)

### 6. Mid CTA (`.mid-cta`)
- **Type:** Flow content
- **Interaction:** Static (fade-in on scroll reveal), button has pulse animation
- **Content:** CTA button

### 7. Why Most Resellers Fail (`.fail`)
- **Type:** Flow content
- **Interaction:** Static (fade-in on scroll reveal)
- **Content:** 3 failure reason cards

### 8. FAQs (`.faqs`)
- **Type:** Flow content
- **Interaction:** Click-driven accordion (expand/collapse on click)
- **Content:** 5 FAQ items with chevron icons

### 9. Final CTA (`.final-cta`)
- **Type:** Flow content
- **Interaction:** Static (fade-in on scroll reveal), button has pulse animation
- **Content:** Heading with gold accent, paragraph, CTA button, glow effect

### 10. Footer / Disclaimer (`.disclaimer`)
- **Type:** Flow content
- **Interaction:** Static
- **Content:** Income disclaimer text

## Dependencies
- Header is fixed — must be rendered above all sections
- All sections share `.container` width constraint (max-width: 860px, padding: 0 25px)
- All CTA buttons link to `https://whop.com/jacob-resells/reselling-mastery1/`
- Sections use `--section-gap: clamp(56px, 7vw, 88px)` for vertical spacing
