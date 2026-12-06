# Project memory

## Product intent & audience

- Redesign of comedianforever.com for "Comedian Forever" (FOREVER), a comedian's promotional site built with Vite + React.
- Goal: promote upcoming live shows, grow social following, and present Forever's profile/portfolio; audience is comedy fans and potential bookers.
- Reference site for look and feel: hilaryokello.com (tour-style, editorial presentation).
- Deliberately omits show locations — dates/venues pending. Add locations only when the user provides them.
- Now a two-page site: single-page-style homepage plus a dedicated About & Portfolio page at `/about` covering who Forever is, what he does, and a stage image gallery.

## Brand personality & voice

- High-energy, hype-driven comedy brand: "Catch FOREVER Live!", "unforgettable comedy experiences."
- Voice is direct, exciting, second-person ("Get ready…", "hit the stage near you!").
- About page extends this with a professional profile tone: comedian, host, and storyteller identity.

## Visual design & UX direction

- Editorial, image-led design inspired by hilaryokello.com: dark full-bleed photography, oversized display typography, tour-first flow.
- Homepage structure: hero led by first uploaded performance photo; second photo as tour/upcoming-shows section background; audience/energy imagery as social proof.
- Upcoming Shows copy (approved): "Up Coming Shows / Catch FOREVER Live! / Get ready for unforgettable comedy experiences…".
- About/Portfolio page (`/about`): profile hero → "what he does" section → three service directions → staged image gallery using all four photos. Editorial responsive gallery layouts, entrance animations.
- Logo ("Expertise Entertainments" asset) placed in the footer, not the header.
- Footer social links: Instagram @forevercfr, Facebook "Comedian Forever", YouTube "Comedian Forever".
- Apple-style motion layer (user-requested): scroll-linked depth/parallax on hero and tour imagery, smooth in-view section reveals, subtle hover movement; `prefers-reduced-motion` support covers both pages. Motion kept restrained to fit the editorial design.
- Responsive throughout; mobile navigation menu and anchor-based section navigation; About page reachable from main nav.

## Decisions, constraints & rationale

- No locations anywhere on the site until dates/venues are confirmed.
- Social handles verified from user input; footer links to these exact profiles.
- Supplied photos are canonical imagery: photo 1 = hero, photo 2 = section background; all four used across the site, with the newest set featured in the About gallery.
- Portfolio lives on a separate `/about` page rather than a homepage section, per user request.
- Motion implemented via the existing stack (CSS/JS with Tailwind), no new animation libraries.
- Build passes type-check, lint, and production build.

## Open questions & assumptions

- Actual show dates and venues unknown — assume "coming soon"/anticipation framing until provided.
- Two-page structure (home + `/about`); no other pages requested yet.
- Ticketing/booking links not yet available.
- Logo asset identity ("Expertise Entertainments") assumed to be the official brand mark.
- Exact Apple-motion styling (timing curves, parallax intensity) not yet reviewed by the user; expect tuning feedback.
- About page copy ("what he does" claims: comedian, host, storyteller) inferred from user request; confirm accuracy if user provides bio details.