# Portfolio

Personal portfolio of Abdul Raafay Khan, AI/ML Engineer and Data Scientist
based in Mumbai, India.

## Pages

- **About**: availability status, current focus and quick links
- **Education**: degrees and diploma on a timeline
- **Projects**: selected work with tech tags and source links
- **Career**: work experience on a timeline
- **Contact**: contact form with validation

## Stack

- [Next.js](https://nextjs.org) 14 (App Router) with TypeScript
- [Tailwind CSS](https://tailwindcss.com) with shadcn/ui components
- Geist Sans and Geist Mono
- react-hook-form with Zod for form validation
- next-themes for light, dark and system modes
- next-view-transitions for page transitions
- next-intl for message based content

## Getting started

```bash
npm install
npm run dev
```

The site runs at http://localhost:3000.

## Editing content

Almost all page content lives in `src/messages/en.json` (hero text,
education, career, projects, contact strings). Profile name, initials and
social links live in `src/data/index.ts`.

## Contact form email

The form posts to `/api/send`, which validates the payload and accepts it
without delivering email until a `RESEND_API_KEY` is configured. To
enable delivery, create a free [Resend](https://resend.com) account, set
`RESEND_API_KEY` in `.env` (and on Vercel), and verify a sender domain.

## Project structure

- `src/app/` — routes, layouts and the API route
- `src/components/` — feature components and UI primitives
- `src/messages/` — page content
- `src/data/` — profile and social links
- `src/constants/` — navigation items
- `context/` — project documentation and build plan
- `scraper/` — reserved for a future data-fetching module (dormant)

## License

See [LICENSE](./LICENSE). Personal content belongs to Abdul Raafay Khan.
