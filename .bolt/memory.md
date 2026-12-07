# Project memory

## Product intent & audience

- Redesign of comedianforever.com for "Comedian Forever" (FOREVER), a comedian's promotional site built with Vite + React.
- Goal: promote upcoming live shows, grow social following, and present Forever's profile/portfolio; audience is comedy fans and potential bookers.
- Reference site for look and feel: hilaryokello.com (tour-style, editorial presentation).
- Deliberately omits show locations and exact dates — add only when the user provides them.
- Two-page site: homepage plus About & Portfolio page at `/about`.
- Current centerpiece: 2027 world tour announcement — "THE SOCIAL EXPERIMENT WORLD TOUR", coming next year, no date fixed yet.
- Fan capture now part of the site: email signup collects addresses for when tour dates are released.

## Brand personality & voice

- High-energy, hype-driven comedy brand: "Catch FOREVER Live!", "unforgettable comedy experiences."
- Voice is direct, exciting, second-person ("Get ready…", "Stay close").
- Signup copy matches hype tone: "Get notified when dates drop".
- Tour announcement copy: "Get ready · coming next year" eyebrow; "2027 — Coming next year, Date to be announced" status strip; honest anticipation framing, no fake dates.

## Visual design & UX direction

- Editorial, image-led design: dark full-bleed photography, oversized display typography, tour-first flow.
- Homepage: hero with first performance photo + side note teasing the tour; tour section is a dedicated 2027 campaign band — giant translucent "2027" behind the photo, three-line stacked title ("THE SOCIAL / EXPERIMENT / WORLD TOUR") with "EXPERIMENT" in red italics, bordered date-TBA strip, "Stay close" link scrolling to socials.
- Tour section layers (back to front): video layer (hidden until asset exists) → performance photo backdrop → "2027" watermark → title → date strip → signup form.
- Signup form: bold red CTA under the tour title, dark editorial styling, stacks on mobile; swaps to a confirmation state after join; duplicate emails get a friendly "already on the list" message, not an error.
- Second photo as tour section background; audience/energy imagery as social proof.
- About page (`/about`): profile hero → "what he does" → three service directions → image gallery using all four photos; editorial responsive layouts, entrance animations.
- Logo ("Expertise Entertainments" asset) in the footer, not the header.
- Footer socials: Instagram @forevercfr, Facebook "Comedian Forever", YouTube "Comedian Forever".
- Apple-style motion layer: scroll-linked parallax on hero/tour imagery, in-view reveals, subtle hovers; `prefers-reduced-motion` support on both pages; restrained to fit editorial style.
- Responsive throughout; mobile nav menu, anchor-based section nav, About in main nav. Long tour title scales down without clipping on mobile.
- SEO/social metadata updated: tour mentioned in description; performance image replaces Bolt default social-preview references.

## Decisions, constraints & rationale

- No dates or locations anywhere until confirmed; "Date to be announced" framing instead.
- Signup emails stored in the project database as a private list; access tightened to least privilege on top of RLS — not readable or editable via the website.
- Video background built asset-agnostic: if a file named `tour-teaser.mp4` is dropped into the media folder it autoplays muted on loop behind the watermark/title with a fade-in over the photo; photo returns if removed. YouTube embed offered as alternative.
- Social handles verified from user input.
- Supplied photos are canonical: photo 1 = hero, photo 2 = tour background; all four used site-wide, newest set in About gallery.
- Portfolio on separate `/about` page, per user request.
- Tour title treated as the site's primary visual message; user asked for bold, visible, professional.
- Motion via existing stack (CSS/JS + Tailwind), no new animation libraries.
- Build passes type-check, lint, and production build.
- Hosting handled outside Bolt: GitHub repo + Pages, custom domain, badge removal requires paid Bolt plan.

## Open questions & assumptions

- Teaser video asset not yet provided (`tour-teaser.mp4` placeholder path reserved); YouTube embed possible if preferred.
- Show dates/venues unknown — anticipation framing until provided.
- Signup list management/notify workflow (how fans get emailed when dates drop) not yet defined.
- Two-page structure; no other pages requested.
- Ticketing/booking links not yet available.
- Logo identity ("Expertise Entertainments") assumed to be official brand mark.
- Exact Apple-motion styling (curves, parallax intensity) not yet user-reviewed; expect tuning.
- About page copy (comedian, host, storyteller) inferred; confirm against bio details when provided.