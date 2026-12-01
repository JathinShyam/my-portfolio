# Project memory

## Product intent & audience

- Personal portfolio/website showcasing the user's work and writings.
- Includes a "writings" section that mirrors articles published on Medium.

## Brand personality & voice

- Professional personal brand; content presented cleanly with excerpts and metadata.
- Design goal: production-quality, distinctive, not generic.

## Visual design & UX direction

- Blog/writings list entries include: title, date, reading time, excerpt, and cover image.
- Tailwind CSS for styling; Lucide React for icons.
- Components/modules imported via `@/` path alias (`src/`).

## Decisions, constraints & rationale

- Medium articles are maintained manually in the writings list; no automated Medium feed integration.
- Rationale: public search does not reliably expose the user's current Medium article list, so guessing risks incorrect titles/links. User must provide new article links or titles for updates.
- Tech stack constrained to Vite + React + Tailwind + Lucide React; no extra UI/icon packages unless explicitly requested.

## Open questions & assumptions

- User's Medium profile URL/handle is not confirmed in project context — needed to streamline future updates.
- Preferred ordering of writings (chronological vs. featured) not yet confirmed.
- Cover images: sourced from Medium articles or custom assets? Not confirmed.