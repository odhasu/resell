# StudentResults Specification

## Overview
- **Target file:** `src/components/StudentResults.tsx`
- **Screenshot:** `docs/design-references/desktop-fullpage.png` (results area)
- **Interaction model:** Static with fade-in reveal

## DOM Structure
```
<section class="results fade-in" padding:36px 0 56px>
  <div class="container" max-width:860px>
    <h2 class="section-heading">Student Results</h2>
    <div class="video-wrap video-wrap--youtube">
      <iframe> YouTube embed </iframe>
    </div>
    <div class="result-block">  (×3 — Theo, Elliot, More)
      <h3> result heading </h3>
      <div class="result-block__images">
        <div class="result-img-wrap"> <img> </div>  (×2 or ×3 per block)
      </div>
    </div>
    <div class="more-results-grid">  (for the "More" block with MP4 videos)
      <div class="portrait-video-wrap"> <video> </div>  (×2)
    </div>
  </div>
</section>
```

## Computed Styles

### section.results
- padding: 36px 0 56px

### h2
- fontFamily: Inter, sans-serif
- fontSize: 28px
- fontWeight: 900
- color: rgb(255, 255, 255)

### div.video-wrap--youtube
- backgroundColor: rgb(10, 10, 10)
- borderRadius: 18px
- border: 1px solid rgba(255, 255, 255, 0.07)
- overflow: hidden
- Aspect ratio 16/9

### iframe
- width: 100%
- No border

### h3 (result block heading)
- fontFamily: Inter, sans-serif
- fontSize: 16px
- fontWeight: 700
- color: rgb(255, 255, 255)

### div.result-img-wrap
- Images displayed side by side
- borderRadius (likely 8-10px)
- overflow: hidden

### video (MP4)
- autoplay, loop, muted, no controls
- Portrait orientation (vertical video)
- borderRadius: 8-10px
- objectFit: cover

## States & Behaviors

### Fade-in reveal
- Section starts hidden, transitions in when scrolled into view

### Image hovers
- Subtle scale/opacity change on hover

### YouTube embed
- Standard YouTube iframe — click to play

### MP4 videos
- Autoplay, loop, muted — play inline automatically

## Assets
- YouTube embed: https://www.youtube.com/embed/5cSzGTADpiU
- Theo images (3): `public/images/theo-1.jpg`, `public/images/theo-2.jpg`, `public/images/theo-3.jpg`
- Elliot images (2): `public/images/elliot-1.jpg`, `public/images/elliot-2.jpg`
- MP4 videos (2): `public/videos/before-after-1.mp4`, `public/videos/before-after-2.mp4`

## Text Content (verbatim)
- Section heading: "Student Results"
- Block 1 heading: "How Theo made £11k in 6 weeks at 18"
- Block 2 heading: "Elliot scaled from his bedroom to a unit"
- Block 3 heading: "More Student Results"

## Responsive Behavior
- **Desktop (1440px):** YouTube at top, result blocks below with images side by side
- **Mobile (390px):** Images stack or scroll horizontally, videos stack vertically
