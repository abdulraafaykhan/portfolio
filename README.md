<div align="center">

# Abdul Raafay Khan | Portfolio

A minimal, content-driven developer portfolio. Five pages, timeline
layouts, light and dark themes, and every word on the site driven by
a single JSON file, so content and design never tangle.

Fork it, edit one file, and it becomes yours.

[![Next.js](https://img.shields.io/badge/Next.js-14-black?logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![License](https://img.shields.io/badge/License-MIT-green)](./LICENSE)

![Preview](public/opengraph-image.png)

</div>

## Pages

| Route        | Page      | What it holds                                                  |
| ------------ | --------- | -------------------------------------------------------------- |
| `/`          | About     | Hero with availability badge, tagline, bio and link buttons    |
| `/education` | Education | Degrees and programs as timeline entries with bullets          |
| `/projects`  | Projects  | Card grid with tech tag icons, pagination and repo links       |
| `/career`    | Career    | One block per employer, roles with date ranges and bullets     |
| `/contact`   | Contact   | Validated contact form with spam protection and toast feedback |

## Features

- **Content-driven.** Hero, bio, education, career, projects and every
  form label live in one typed message file. Components hold no copy.
- **Timeline layouts.** Education and career entries render as vertical
  timelines with badges, date ranges and bullet details.
- **Project cards.** Tech tag icons, hover previews, pagination and
  links to source.
- **Theming.** Light, dark and system themes from a settings menu.
- **Motion.** Smooth view transitions between pages and quiet hover
  micro interactions.
- **Contact form.** Live validation, spam protection and toast feedback
  out of the box. Email delivery is a one-variable switch (see below).
- **Responsive.** From small phones to wide desktops.

## Tech Stack

| Layer    | Technology                           |
| -------- | ------------------------------------ |
| Framework| Next.js 14 (App Router) + TypeScript |
| Styling  | Tailwind CSS + shadcn/ui             |
| Fonts    | Geist Sans + Geist Mono              |
| Forms    | react-hook-form + Zod                |
| Theming  | next-themes                          |
| Motion   | next-view-transitions                |
| Content  | next-intl message files              |
| Email    | Resend (optional)                    |

## Quick Start

Requires Node.js 18.17 or later.

```bash
git clone https://github.com/abdulraafaykhan/portfolio.git
cd portfolio
npm install
npm run dev
```

Open http://localhost:3000 to see it running.

For a production build:

```bash
npm run build
npm start
```

## Make It Yours

The site is built to be reused. Everything personal lives in a handful
of well-marked places, and the component code never needs to change.

| To change                               | Edit                          |
| --------------------------------------- | ----------------------------- |
| All page content, in every section      | `src/messages/en.json`        |
| Display name, monogram, social links    | `src/data/index.ts`           |
| Tech tag icons on project cards         | `src/data/index.ts`           |
| Avatar, favicon set, share image        | `public/`                     |
| Theme tokens and colors                 | `src/app/styles/`             |
| Page title and metadata                 | `src/app/[locale]/layout.tsx` |

**1. Content** in `src/messages/en.json`:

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
tech tags, repo links and preview images) and every label on the
contact form.

**2. Profile and links** in `src/data/index.ts`: `AVATAR` for the
displayed name and monogram initials, `LINKS` for the icon buttons on
the About page, and `iconMap` for the project tag icons.

**3. Branding.** Replace `public/assets/avatar.svg` with a photo or
monogram, swap the favicon set and `opengraph-image.png` in `public/`,
and update the page title in `src/app/[locale]/layout.tsx`.

**4. Navigation.** Pages follow one pattern. Copy the
`src/app/[locale]/career` folder and its component to add a new
section, then register the route in `src/constants/index.ts`.

## Contact Form Email

The form validates input and accepts messages out of the box. To
deliver them by email:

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

Any host that can run `npm run build && npm start` works too.

## Credits

The visual design is a rebuild of
[Emanuel Peire's portfolio](https://github.com/emapeire/portfolio), an
MIT licensed project. This repository continues under the same
license, with the original copyright preserved in [LICENSE](./LICENSE).

## License

Released under the [MIT License](./LICENSE).
