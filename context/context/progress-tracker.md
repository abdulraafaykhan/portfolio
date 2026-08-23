# Progress Tracker

Update this file after every meaningful implementation change.

## Current Phase

- Complete (initial build)

## Current Goal

Portfolio built, verified and pushed. Remaining items are optional
enhancements.

## Completed

- Context files filled in for this project.
- Personal data collected from the résumé and GitHub profile.
- Unit 1: scaffold (Next.js 14, TypeScript, Tailwind, Geist, tokens).
- Unit 2: shared layout (header with Settings theme dropdown, footer,
  404, monogram favicon, opengraph image).
- Unit 3: About page (hero, availability badge, links).
- Unit 4: Education page (three institutions, certifications block).
- Unit 5: Projects page (7 projects, tag tiles, pagination UI).
- Unit 6: Career page (Spinnaker Analytics block).
- Unit 7: Contact page (form, Zod validation, stubbed API route).
- Unit 8: content, icons and generated SVG cover art.
- Unit 9: production build passes; browser pass on all six routes in
  light and dark; mobile check at 390px and 320px with no horizontal
  overflow (header nav scrolls, footer wraps); README rewritten.

## In Progress

- None.

## Next Up

- Enable email delivery when a Resend API key is provided.
- Replace generated SVG project covers with real screenshots over time.
- Deploy on Vercel and point SITE.url at the live domain.

## Open Questions

- Email sending stays stubbed until a Resend API key is provided.
- No X/Twitter or link hub button for now (owner has none); hero shows
  four link buttons.

## Architecture Decisions

- From-scratch rebuild inspired by emapeire/portfolio (MIT) rather than a
  code copy, per owner decision. Design credit goes in the README.
- English only; the i18n layer of the reference was dropped.
- Contact send route validates with the shared Zod schema, then accepts
  without delivering email until RESEND_API_KEY is configured; wiring
  steps are documented in the route and README.
- Tech tags use brand-colored letter tiles instead of scraped brand SVGs
  to keep the look consistent and licensing clean.
- Scraper module left dormant; invariants updated to record that.

## Session Notes

- Résumé PDF parsed; education, internship, projects and certifications
  extracted. GitHub repos mapped to projects (Compliance_QA_Pipeline is
  Brand Guardian). Spinnaker Analytics website verified.
- Nav order per owner: About | Education | Projects | Career | Contact.
- Monogram is ARK (three letters).
- Owner later requested pixel-level design parity with the reference
  portfolio. The codebase now mirrors the reference implementation
  (licensed under the repository LICENSE file) with local content in
  src/messages/en.json, English-only locale, an added Education page in
  the timeline style, and letter-mark tag icons for the AI/ML stack.
- Certifications from the résumé are currently not displayed (the
  reference design has no such section); flagged as a next-up option.
- Browser verification done through the in-app browser on localhost:3000.
