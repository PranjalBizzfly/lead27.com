# Design System

Tokens live in `src/app/globals.css` (`@theme`, Tailwind v4). The palette is **provisional** until official brand assets are verified. Only the logo is confirmed.

## Logo
Rounded square (radius 9px at 36px) with a 135° gradient from `#8fb8ff` to `#5b7cf0`, a white bold "L", and the bold sans wordmark "Lead27". Components: `LogoMark`, `Logo` (`light` variant for dark surfaces). The favicon is `src/app/icon.svg`.

## Colour
| Token | Value | Use |
|---|---|---|
| ink | #0d1117 | Hero and footer backgrounds, primary text |
| paper | #f5f2ec | Page background |
| paper-2 | #ebe6dc | Alternating sections |
| line | #d9d2c4 | Borders |
| muted | #5f6470 | Secondary text |
| brass / brass-light | #a8834a / #d4b37c | Accent, CTAs, eyebrows |
| signal | #b5452f | Errors, "verification pending" badge |

## Typography
Fraunces (display, headings) and Inter (body, wordmark), via `next/font` with `display: swap`. Headings use `text-balance`.

## Components
Header (sticky, dropdowns, mobile drawer, Escape to close), Footer, Hero (breadcrumbs, status badge, "tension orb" motif), ThemeCards, PageCard/CardGrid, program timeline (homepage), FaqList (native `<details>`), CTA, RelatedLinks, ContactForm, NewsletterForm.

## Motion
Fade-up on headings, card lift on hover, counter-rotating rings in heroes. All motion is disabled under `prefers-reduced-motion`.

## Status badges
Official information, Editorial and Verification pending. Every content page shows one.
