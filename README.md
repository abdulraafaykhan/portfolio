# Portfolio

A fast, minimal developer portfolio with a clean timeline design, light
and dark themes, and content driven entirely by a single JSON file.

![Preview](public/opengraph-image.png)

![Next.js](https://img.shields.io/badge/Next.js-14-black?logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178C6?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-06B6D4?logo=tailwindcss&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-green)

## Features

- Five pages: About, Education, Projects, Career and Contact
- Timeline layout for education and career entries
- Project cards with tech tag icons, hover previews and repo links
- Light, dark and system themes with a settings menu
- Smooth page transitions and hover micro interactions
- Contact form with live validation, spam protection and toast feedback
- Fully responsive, from small phones to wide desktops

## Tech Stack

| Layer    | Technology                          |
| -------- | ----------------------------------- |
| Framework| Next.js 14 (App Router) + TypeScript |
| Styling  | Tailwind CSS + shadcn/ui            |
| Fonts    | Geist Sans + Geist Mono             |
| Forms    | react-hook-form + Zod               |
| Theming  | next-themes                         |
| Motion   | next-view-transitions               |
| Content  | next-intl message files             |
| Email    | Resend (optional)                   |

## Quick Start

```bash
npm install
npm run dev
```

Open http://localhost:3000 to see it running.

Production build:

```bash
npm run build
npm start
```

## Make It Yours

The site is built to be reused. Everything personal lives in two places.

**1. Page content** in `src/messages/en.json`:

```json
{
  "hero": {
    "available": "Available for work",
    "about": {
      "title": "Your tagline here. Based in Your City, Country",
      "description": "Your bio paragraph here."
    }
  }
}
```

The same file holds education entries, career entries, projects (with
tech tags, repo links and preview images) and every label on the contact
form. No component changes needed.

**2. Profile and links** in `src/data/index.ts`:

- `AVATAR`: displayed name and monogram initials
- `LINKS`: the icon buttons on the About page
- `iconMap`: tag icons for project badges

**3. Branding**:

- Replace `public/assets/avatar.svg` with a photo or monogram
- Replace the favicon set and `opengraph-image.png` in `public/`
- Update the page title in `src/app/[locale]/layout.tsx`

**4. Navigation**: pages follow the same pattern. Copy
`src/app/[locale]/career/page.tsx` and its component to add a new
section, then register it in `src/constants/index.ts`.

## Contact Form Email

The form validates input and accepts messages out of the box. To deliver
them by email:

1. Create a free [Resend](https://resend.com) account
2. Add `RESEND_API_KEY` to `.env` (see `.env.example`)
3. Update the sender and recipient in `src/app/api/send/route.ts`

## Project Structure

```
src/
├── app/
│   ├── [locale]/        # pages: about, education, projects, career, contact
│   ├── api/send/        # contact form endpoint
│   └── styles/          # global styles and theme tokens
├── components/          # feature components and UI primitives
│   └── ui/              # shadcn/ui base components
├── constants/           # navigation items
├── data/                # profile, links and tag icons
├── hook/                # pagination hook
├── lib/                 # utilities and form validation
├── messages/            # all page content (en.json)
└── i18n.ts              # locale configuration
public/
├── assets/              # avatar and 404 animation
└── projects/            # project preview images
```

## Deployment

The easiest path is Vercel:

1. Push the repo to GitHub
2. Import it at [vercel.com/new](https://vercel.com/new)
3. Add `RESEND_API_KEY` as an environment variable if email is needed

Any Node.js host running `npm run build && npm start` works too.

## License

Released under the [MIT License](./LICENSE).
