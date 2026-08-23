# Code Standards

## General

- Keep components small and single purpose; one concern per file.
- Fix root causes, do not layer workarounds.
- Match the existing style of the file being edited.

## TypeScript

- Strict mode throughout, no `any`.
- Shared types live in `src/types.d.ts`.
- Validate external input at boundaries (the contact API route validates
  its payload before anything else runs).

## Next.js

- Server components by default; add `use client` only where browser
  interactivity requires it (forms, theme toggle, dropdowns).
- Metadata for every route via the `metadata` export.
- Route handlers stay focused on one responsibility.

## Styling

- Tailwind utility classes with token semantics (`bg-background`,
  `text-muted-foreground`); no hardcoded hex values in components.
- Follow the radius scale in `ui-context.md`.

## Content

- All personal content lives in `src/data/index.ts`; nav and site
  metadata in `src/constants/index.ts`.
- Dates use the `Month, YYYY` display format.
- Copy is written to read like a person wrote it: concrete, plain verbs,
  no filler, no em dashes.

## File Organization

- `src/app/` — routes, layouts, API route, global styles.
- `src/components/` — feature components, `ui/` primitives, `icons/`.
- `src/data/` — personal content (profile, links, projects, career,
  education).
- `src/constants/` — navigation and site metadata.
- `src/lib/` — utilities and validation schemas.
- `src/hook/` — shared client hooks.
- `public/` — static assets (project covers, favicon).
