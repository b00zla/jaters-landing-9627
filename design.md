# Jater's — Design System

Coming-soon landing page for **Jater's**, a fry-focused street-food brand launching as a
food truck in Durham Region, Ontario (Oshawa area) before moving to a storefront.

Vibe: bold, playful, hot-out-of-the-fryer street-food energy. Not corporate. Mobile-first.

## Colors

```
--gold:        #FFC12B   /* primary — golden-fries yellow, main page background */
--gold-deep:   #F5A012   /* deeper amber for gradients / hovers */
--amber:       #E8860C   /* accent amber */
--charcoal:    #17110B   /* near-black fry-oil brown — text, footer, dark bands */
--brown:       #2A1D12   /* rich brown for secondary dark surfaces */
--cream:       #FFF3D6   /* warm off-white for cards / on-dark text */
--ketchup:     #E23A25   /* tiny accent pop only (dots, underlines) — use sparingly */
```

Rules: page is dominated by warm gold. Dark charcoal/brown provides contrast for text,
the "let us cook.." band, and the footer. Ketchup red only for micro-accents.

## Typography (Google Fonts)

- **Display / wordmark**: `Anton` — huge, uppercase, tight tracking. Used for "JATER'S" hero
  wordmark and section headlines.
- **Script accent**: `Pacifico` — playful, confident script for "let us cook.." and highlighted
  accent words inside headlines.
- **Body / UI**: `Poppins` (400/500/600/700) — clean, rounded, friendly.

## Layout

- Mobile-first, single page. Max content width ~1100px, generous padding.
- Hero: giant centered "JATER'S" wordmark as the dominant element, tilted fry photo cards
  scattered around it, short subline + primary email CTA.
- Dark "let us cook.." band with oversized Pacifico script + scrolling marquee of fry words.
- About: two-column (text + image) on desktop, stacked on mobile.
- Email signup: bold gold card, pill input + dark button.
- Social: big tappable IG + TikTok buttons.
- Dark footer: Jater's © 2026 + contact email.

## Components

- Rounded chunky cards (border-radius 24–32px), thick charcoal borders, hard drop shadows
  (offset solid shadow, e.g. `8px 8px 0 #17110B`) for the bold sticker/street feel.
- Pill badges ("COMING SOON").
- Photo cards tilted with slight rotation, thick borders.

## Motion (motion/react)

- One orchestrated page-load: staggered fade/rise of hero elements.
- Subtle float on photo cards, infinite marquee on the cook band.
- Buttons: press/scale + shadow shift on hover.
