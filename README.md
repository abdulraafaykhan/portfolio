# Portfolio

Personal portfolio of Abdul Raafay Khan, AI/ML Engineer and Data Scientist
based in Mumbai, India.

## Pages

- **About**: availability status, current focus and quick links
- **Education**: degrees, diploma and certifications
- **Projects**: selected work with tech tags and source links
- **Career**: work experience with roles and achievements
- **Contact**: contact form with validation

## Stack

- [Next.js](https://nextjs.org) 14 (App Router) with TypeScript
- [Tailwind CSS](https://tailwindcss.com) with shadcn/ui component patterns
- Geist Sans and Geist Mono
- react-hook-form with Zod for form validation
- next-themes for light, dark and system modes

## Getting started

```bash
npm install
npm run dev
```

The site runs at http://localhost:3000.

## Contact form email

The form posts to `/api/send`, which validates the payload and currently
accepts it without delivering email. To enable delivery, create a free
[Resend](https://resend.com) account, install the `resend` package, set
`RESEND_API_KEY` in `.env`, and send the message from the route handler.

## Project structure

- `src/app/` — routes, layouts and the API route
- `src/components/` — feature components and UI primitives
- `src/data/` — all personal content in one place
- `src/constants/` — navigation and site metadata
- `context/` — project documentation and build plan
- `scraper/` — reserved for a future data-fetching module (dormant)

## Credits

Design inspired by [Emanuel Peire's portfolio](https://github.com/emapeire/portfolio)
(MIT). Built from scratch for this site.

## License

All personal content belongs to Abdul Raafay Khan. The site code is
available for learning purposes; please do not republish it as your own
portfolio without significant changes.
