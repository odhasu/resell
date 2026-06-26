# Behavior Bible — mastery.jacobresells.com

## Scroll Sweep

### Header Scroll Behavior
- **Header stays transparent at all scroll positions** — no background change, no shadow, no backdrop filter
- No state transition on scroll
- `position: fixed`, `z-index: 100`

### Fade-In Reveal Animations
- Sections with class `fade-in`: `.modules`, `.results`, `.mid-cta`, `.fail`, `.faqs`, `.final-cta`
- Triggered by IntersectionObserver — sections animate in when they enter the viewport
- Also scroll-triggered (sections below the fold start hidden and fade in on scroll)

### No Scroll-Snap
- No `scroll-snap-type` or `scroll-snap-align` anywhere

### No Smooth Scroll Library
- No Lenis (no `.lenis` class)
- No Locomotive Scroll
- Just `html { scroll-behavior: smooth; }` for anchor navigation

## Click Sweep

### CTA Buttons
- All "GET STARTED NOW" buttons link to `https://whop.com/jacob-resells/reselling-mastery1/`
- Buttons have `animation: btn-pulse` (pulsing box-shadow glow)
- Click: opens external URL (no internal routing)

### FAQ Accordion
- 5 FAQ items: "Do I need experience to start?", "How much money do I need to start?", "How long does it take to see results?", "Is this still working in 2026?", "What if I don't live in the UK?"
- Click on trigger button expands/collapses the panel
- Chevron SVG rotates on expand
- Content text revealed below

### Wistia Video (Hero)
- Video thumbnail with play button overlay
- Click: plays Wistia video inline
- Play button has hover effect

### YouTube Embed (Student Results)
- Standard YouTube iframe embed
- Click: plays YouTube video

## Hover Sweep

### CTA Buttons
- Hover: scale slightly + enhanced glow (CSS transform + box-shadow transition)

### Module Cards (`.module-card`)
- Hover: background changes from `--bg-card` (#0e0e0e) to `--bg-card-hover` (#131313)
- Border color brightens slightly
- Transition: all 0.25s

### FAQ Accordion Items
- Hover on trigger: slight background/border change

### Student Result Images
- Hover: slight scale/opacity change on image wraps

### Links
- Standard hover opacity/text-decoration changes

## Responsive Sweep

### Desktop (1440px)
- Max content width: 860px, centered
- Modules grid: 2 columns? (need to verify exact layout)
- Credibility bar: side-by-side blocks
- Result images: side-by-side

### Tablet (768px)
- Layout adjusts, margins reduce
- Breakpoint at 768px — CSS media query exists but styles are minimal

### Mobile (520px / 390px)
- **Breakpoint at 520px** — major layout shift
- Single column layout
- Modules grid: 1 column
- Credibility bar: stacks vertically
- Hero headline: font size reduces
- CTA buttons: full-width
- Padding: reduces to 16px
- Section gap: reduces

## Keyframe Animations

### `btn-pulse` (on CTA buttons)
- Pulses box-shadow glow between two intensity levels
- Duration: ~2s, infinite
- Creates a "breathing" glow effect

### `spark-pulse` (on ✦ sparkle in header)
- Pulses opacity and text-shadow of the sparkle character
- Duration: ~2s, infinite
- Creates a glowing sparkle effect

### `rec-pulse` (on recording dot in hero sub-badge)
- Pulses opacity and box-shadow of a red dot
- Duration: ~1.5s, infinite
- Simulates a recording indicator

## Videos

### Wistia VSL (Hero)
- Embedded via Wistia player
- Has custom thumbnail overlay with play button
- Not autoplay — requires click to play

### YouTube Embed (Student Results)
- Iframe embed of `https://www.youtube.com/embed/5cSzGTADpiU`
- Standard YouTube player controls

### MP4 Before/After Videos (More Student Results)
- Two `<video>` elements: `before-after-1.mp4`, `before-after-2.mp4`
- Both: `autoplay`, `loop`, `muted`, no controls
- Portrait/vertical orientation (mobile screen recordings)
- Act as animated testimonials/demos
