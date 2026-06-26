# CredBar Specification

## Overview
- **Target file:** `src/components/CredBar.tsx`
- **Screenshot:** `docs/design-references/desktop-fullpage.png` (credibility section)
- **Interaction model:** Static (fade-in on scroll reveal)

## DOM Structure
```
<section class="cred-bar" position:relative z-index:1>
  <div class="container" max-width:860px padding:0 25px>
    <div class="cred-stack" display:flex flex-direction:column gap:12px>
      <div class="cred-block">  (×2 — two proof blocks)
        <div class="cred-block__text" padding:20px display:flex flex-direction:column gap:4px>
          <span class="cred-block__stat"> gold gradient text stat </span>
          <span class="cred-block__desc"> muted description text </span>
        </div>
        <div class="cred-block__img-wrap" overflow:hidden border-radius:0 0 18px 18px>
          <img> proof screenshot
          <div class="cred-block__fade"> gradient fade overlay at bottom </div>
        </div>
      </div>
    </div>
  </div>
</section>
```

## Computed Styles

### section.cred-bar
- position: relative
- zIndex: 1
- backgroundColor: transparent

### div.cred-stack
- display: flex
- flexDirection: column
- gap: 12px

### div.cred-block
- backgroundColor: rgb(14, 14, 14) (--bg-card)
- borderRadius: 18px (--radius-lg-site)
- border: 1px solid rgba(255, 255, 255, 0.07)
- position: relative
- transition: border-color 0.2s

### div.cred-block__text
- display: flex
- flexDirection: column
- gap: 4px
- padding: 20px 20px 18px
- position: relative

### span.cred-block__stat
- fontFamily: Inter, sans-serif
- fontSize: 25.6px
- fontWeight: 900
- lineHeight: 29.44px
- letterSpacing: -1.024px
- paddingBottom: 4px
- color: transparent
- background: linear-gradient(135deg, #ffe580 0%, #f0a500 100%)
- -webkit-background-clip: text
- -webkit-text-fill-color: transparent
- display: block

### span.cred-block__desc
- fontFamily: Inter, sans-serif
- fontSize: 13.6px
- fontWeight: 400
- lineHeight: 21.76px
- color: rgb(102, 102, 102) (--text-muted)

### div.cred-block__img-wrap
- overflow: hidden
- borderRadius: 0 0 18px 18px
- position: relative
- zIndex: 1

### img (inside cred-block__img-wrap)
- width: 100%
- maxWidth: 100%
- display: block
- objectFit: cover

### div.cred-block__fade
- position: absolute
- bottom: 0, left: 0, right: 0
- height: 60px
- background: linear-gradient(to top, rgb(14,14,14) 0%, rgba(0,0,0,0) 100%)

## States & Behaviors

### Hover (cred-block)
- border-color transitions slightly (0.2s), subtle highlight

## Assets
- Block 1 image: `public/images/six-figures-screenshot.jpg`
- Block 2 image: `public/images/17k-month-screenshot.jpg`

## Text Content (verbatim)
### Block 1
- Stat: "£100,000+"
- Description: "Generated in 2025 using what's inside"

### Block 2
- Stat: "£17,000 Month"
- Description: "Following the Reselling Mastery Framework"

## Responsive Behavior
- **Desktop (1440px):** Blocks stack vertically in cred-stack (flex column)
- **Mobile (390px):** Same vertical stack, images scale to full width, padding reduces to 16px
