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
- Tour announcement copy: honest anticipation framing, no fake dates.

## Visual design & UX direction

- Editorial, image-led design: dark full-bleed photography, oversized display typography, tour-first flow.
- Homepage: hero with first performance photo + side note teasing the tour; tour section is a dedicated 2027 campaign band — giant translucent "2027" behind the photo, three-line stacked title ("THE SOCIAL / EXPERIMENT / WORLD TOUR") with "EXPERIMENT" in red italics, bordered date-TBA strip, "Stay close" link scrolling to socials.
- Tour section layers (back to front): YouTube embed (muted, looping, controls/branding hidden, fade-in over photo, click-through blocked so signup/headline stay interactive) → performance photo backdrop → "2027" watermark → title → date strip → signup form.
- Signup form: bold red CTA under the tour title, dark editorial styling, stacks on mobile; swaps to confirmation state after join; duplicates get friendly "already on the list" message.
- About page (`/about`): profile hero → "what he does" → three service directions → image gallery using all four photos; editorial responsive layouts, entrance animations.
- Logo ("Expertise Entertainments" asset) in the footer, not the header.
- Footer socials: Instagram @forevercfr, Facebook "Comedian Forever", YouTube "Comedian Forever".
- Apple-style motion layer: scroll-linked parallax, in-view reveals, subtle hovers; `prefers-reduced-motion` gets a calm dimmed photo instead of the video on both pages.
- Responsive throughout; mobile nav menu, anchor-based section nav, About in main nav. Long tour title scales down without clipping on mobile.
- SEO/social metadata updated; performance image replaces Bolt default social-preview references.

## Decisions, constraints & rationale

- No dates or locations anywhere until confirmed; "Date to be announced" framing instead.
- Signup emails stored in the project database as a private list; least-privilege access on top of RLS — not readable/editable via the website.
- Tour section background video is now a YouTube embed (user request, replacing the reserved local `tour-teaser.mp4` slot): uses "FOREVER STEREOTYPE" from the verified official "Comedian Forever" channel, embed-enabled, muted/looped/controls-hidden to blend into the design. Requires internet; plays count toward his channel — a plus for YouTube presence. Alternative clips (e.g. "Forever Funny with Forever") can be swapped in on request.
- Social handles verified from user input.
- Supplied photos are canonical: photo 1 = hero, photo 2 = tour backdrop; all four used site-wide, newest set in About gallery.
- Portfolio on separate `/about` page, per user request.
- Tour title is the site's primary visual message; bold, visible, professional.
- Motion via existing stack (CSS/JS + Tailwind), no new animation libraries.
- Build passes type-check, lint, and production build.
- Hosting handled outside Bolt: GitHub repo + Pages, custom domain, badge removal requires paid Bolt plan.

## Open questions & assumptions

- YouTube embed needs connectivity; if offline fallback is a concern, photo backdrop shows instead.
- User may want a different teaser clip than "FOREVER STEREOTYPE".
- Show dates/venues unknown — anticipation framing until provided.
- Signup list management/notify workflow (how fans get emailed when dates drop) not yet defined.
- Two-page structure; no other pages requested.
- Ticketing/booking links not yet available.
- Logo identity ("Expertise Entertainments") assumed to be official brand mark.
- Exact Apple-motion styling not yet user-reviewed; expect tuning.
- About page copy (comedian, host, storyteller) inferred; confirm against bio details when provided.