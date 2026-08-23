# Architecture Context

## Stack

| Layer     | Technology                          | Role                                        |
| --------- | ----------------------------------- | ------------------------------------------- |
| Framework | Next.js 14 (App Router) + TypeScript | Pages, routing, API route                   |
| UI        | Tailwind CSS + shadcn/ui components | Styling, primitives                         |
| Font      | Geist Sans / Geist Mono             | Typography                                  |
| Forms     | react-hook-form + zod               | Contact form state and validation           |
| Theming   | next-themes                         | Light/dark/system toggle                    |
| Hosting   | Vercel                              | Deployment from the GitHub repo             |

## System Boundaries

- `src/app/` — routes and layouts. One folder per page, `api/send` for the
  contact endpoint.
- `src/components/` — feature components (hero, career, education,
  projects, contact) and `ui/` primitives.
- `src/data/` — single source of truth for personal content: profile,
  links, projects, career, education. Components never hardcode content.
- `src/constants/` — nav items and site metadata.
- `src/lib/` — utilities (cn) and form validation schemas.
- `src/hook/` — shared client hooks (pagination).
- `context/` — project context and decisions. Read-first for every session.
- `scraper/` — self-contained data-fetching module governed by its own
  CLAUDE.md. Currently dormant; nothing in the app depends on it.

## Storage Model

- **None**: all content lives in `src/data` TypeScript files and ships with
  the build.
- **Scraper output**: N/A while the module is dormant.

## Auth and Access Model

- Public site, no authentication.

## Invariants

1. The scraper module stays dormant until explicitly revived; the app never
   makes live outbound requests at request time.
2. UI components use CSS variable tokens only, no hardcoded hex values.
3. Personal content changes go through `src/data` and `src/constants`,
   never inline in components.
4. Single language (English); no i18n layer is introduced.
