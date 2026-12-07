# Project memory

## Product intent & audience

- Redesign of comedianforever.com for "Comedian Forever" (FOREVER), a Nigerian comedian's promotional site built with Vite + React.
- Positioning: an international entertainment brand, not a typical comedian portfolio — cinematic, bold, premium.
- Goals: promote the 2027 world tour, grow social following, present profile/portfolio; audience is comedy fans and potential bookers.
- Campaign: "FOREVER IS COMING TO YOUR CITY! 2027 WORLD TOUR — EIGHT COUNTRIES. EIGHTEEN CITIES. ONE MAN. ONE MIC."
- Deliberately omits show locations, dates, and ticket links — add only when the user provides them.
- Two-page site: homepage plus About & Portfolio page at `/about`.
- Fan capture: email signup collects addresses for when tour dates are released.

## Brand personality & voice

- High-energy, hype-driven comedy brand; direct, exciting, second-person voice ("Get ready…", "Stay close").
- Signup copy: "Get notified when dates drop"; tour copy uses honest anticipation framing, no fake dates.
- Campaign counters written as stacked short lines (Eight countries. Eighteen cities. One man. One mic.) for display impact.

## Visual design & UX direction

- Editorial, image-led design: dark full-bleed photography, oversized display typography, tour-first flow.
- Homepage hero is now the campaign attention piece: a user-supplied performance photo is the main hero image, overlaid with the complete tour message ("FOREVER IS COMING TO YOUR CITY!" / "2027 WORLD TOUR" / stacked "EIGHT COUNTRIES. EIGHTEEN CITIES. ONE MAN. ONE MIC.") in bold campaign-poster typography; contrast, spacing, and mobile scaling tuned so copy stays readable without hiding the image.
- Below the hero: tour section is a 2027 campaign band — giant translucent "2027" watermark, three-line stacked title ("THE SOCIAL / EXPERIMENT / WORLD TOUR" with "EXPERIMENT" in red italics), date-TBA strip, "Stay close" link to socials.
- Tour section is a three-slide video rotator, each slide a YouTube embed (muted, looping, controls/branding hidden, click-through blocked) over a performance photo backdrop, with its own navigation dot: slide 3 is "FOREVER — NO SAFE SPACE" (official channel clip).
- Signup form: bold red CTA, dark editorial styling, stacks on mobile; confirmation state and friendly "already on the list" for duplicates.
- Gallery: five-image editorial performance archive (hero, tall portrait, wide stage, detail, portrait rhythm) — framed as a brand archive, not a photo grid; responsive.
- About page (`/about`): profile hero → "what he does" → three service directions → image gallery; entrance animations.
- Logo ("Expertise Entertainments") in footer only; socials: Instagram @forevercfr, Facebook/YouTube "Comedian Forever".
- Apple-style motion layer: scroll-linked parallax, in-view reveals, subtle hovers; `prefers-reduced-motion` gets calm still photos instead of video on both pages.
- Responsive throughout; mobile nav, anchor section nav, About in main nav; long tour titles scale without clipping.
- SEO/social metadata kept current with campaign copy.

## Decisions, constraints & rationale

- No dates/locations/ticket links until confirmed; "Date to be announced" framing.
- Signup emails stored in project database as a private list; least-privilege access on top of RLS, not readable via website.
- Tour background video uses official "Comedian Forever" channel embeds (verified embed-enabled); plays count toward his YouTube presence. Slide roster: "FOREVER STEREOTYPE", plus at least one more, plus "FOREVER — NO SAFE SPACE"; clips swappable on request.
- Gallery photos (five newly supplied) are canonical alongside earlier four; used per supplied layout rhythm.
- The user-supplied hero image is the designated attention spot where the tour advertisement lives; exact campaign wording displayed verbatim per user request.
- Portfolio on separate `/about` page, per user request.
- Motion via existing stack (CSS/JS + Tailwind), no new animation libraries.
- Build passes type-check, lint, and production build; verified after hero poster change.

## Open questions & assumptions

- YouTube embeds need connectivity; photo backdrop is the fallback when reduced-motion or offline.
- User may want different/other teaser clips in the rotator.
- Show dates, venues, and ticket-booking links unknown; booking feature is "readiness" only until supplied.
- Signup list notify workflow (how fans get emailed when dates drop) not yet defined.
- Two-page structure; no other pages requested.
- Logo identity ("Expertise Entertainments") assumed official brand mark.
- Apple-motion styling and new hero poster treatment not yet user-reviewed; expect tuning.
- About page copy (comedian, host, storyteller) inferred; confirm against bio details when provided.
- Eight countries / eighteen cities named destinations not yet specified by user.