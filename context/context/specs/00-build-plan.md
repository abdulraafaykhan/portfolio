# Build Plan

Ordered units for the whole build. Each unit ends with a verified state
and a commit.

## Units

1. Scaffold — Next.js 14 + TS + Tailwind project files, globals.css
   tokens, Geist fonts, installs, empty home page renders — depends on:
   none
2. Shared layout — header with nav + Settings theme dropdown, footer,
   theme provider, container, 404 — depends on: 1
3. About page — hero, availability badge, tagline, bio, link buttons —
   depends on: 2
4. Education page — degree entries in career-item style, certifications
   block — depends on: 2
5. Projects page — cards, tag chips, pagination hook and controls —
   depends on: 2
6. Career page — company block with badge, roles, bullets, link —
   depends on: 2
7. Contact page — form with zod validation, toasts, stubbed API route —
   depends on: 2
8. Content and assets — personal data in src/data, project cover SVGs,
   favicon monogram, opengraph image, .env.example — depends on: 3-7
9. Verify and ship — production build, browser pass (light/dark,
   mobile), README rewrite, push — depends on: 8

---

## Unit 1: Scaffold (spec)

### Goal

A running Next.js dev server with Tailwind theming tokens and Geist
fonts, rendering a blank sectioned home page.

### Verify when done

- [ ] `npm run build` passes
- [ ] Dev server renders at localhost with no console errors
- [ ] Light/dark tokens present in globals.css
