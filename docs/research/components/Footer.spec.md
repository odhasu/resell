# Footer Specification

## Overview
- **Target file:** `src/components/Footer.tsx`
- **Screenshot:** `docs/design-references/desktop-fullpage.png` (bottom)
- **Interaction model:** Static

## DOM Structure
```
<footer class="disclaimer" padding:32px 0>
  <div class="container" max-width:860px>
    <p>
      <strong>INCOME DISCLAIMER:</strong>
      " The results and testimonials shared on this page are not typical..."
    </p>
  </div>
</footer>
```

## Computed Styles

### footer
- padding: 32px 0

### p
- fontFamily: Didot, serif (body font)
- fontSize: 10.88px
- lineHeight: 19.04px
- color: rgb(46, 46, 46) (--text-dim, very muted)
- textAlign: left

### strong
- fontWeight: 700
- color: rgb(46, 46, 46)

## States & Behaviors
- N/A (static text, no interactions)

## Assets
- None

## Text Content (verbatim)
"INCOME DISCLAIMER: The results and testimonials shared on this page are not typical and represent exceptional outcomes. Individual results will vary significantly based on effort, dedication, skill level, market conditions, and numerous other factors outside of our control. There is no guarantee that you will earn any money using the techniques and strategies presented in this course. The average purchaser of educational products sees little to no results. Any income claims or earnings examples are provided for illustrative purposes only and should not be interpreted as a promise or guarantee of your personal earnings. Reselling involves financial risk, and you may lose money. By purchasing, you acknowledge that you are solely responsible for your results and that we make no guarantees regarding your success or income."

## Responsive Behavior
- **Desktop (1440px):** Text within container
- **Mobile (390px):** Same, padding reduces
