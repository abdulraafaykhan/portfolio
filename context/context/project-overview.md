# Portfolio — Abdul Raafay Khan

## Overview

A personal portfolio website for Abdul Raafay Khan, an AI/ML engineer and
data scientist based in Mumbai, India. It presents his education, projects,
and work experience to recruiters and collaborators, and gives visitors a
direct contact channel. The design is a from-scratch rebuild inspired by
Emanuel Peire's portfolio (MIT licensed).

## Goals

1. Present education, projects, career and contact info on a fast, single
   deployment with light/dark theming.
2. Match the structure and visual language of the reference portfolio:
   About | Education | Projects | Career | Contact.
3. Keep all personal content in typed data files so updates never require
   touching component code.

## Core User Flow

1. Visitor lands on About: name, availability badge, tagline, bio, link
   buttons (GitHub, LinkedIn, Email, CV).
2. Visitor browses Education (degrees with bullets, certifications),
   Projects (paginated cards with tech tags and repo links), and Career
   (company blocks with roles and bullets).
3. Visitor opens Contact and submits the form (first name, last name,
   email, message).

## Features

### Pages

- About: hero with availability badge linked to LinkedIn, tagline,
  location, bio, link buttons.
- Education: degree entries styled like career items (institution heading,
  program subtitle, date range, bullets) plus a certifications list.
- Projects: card list, 10 per page, pagination, tech tag chips, GitHub and
  preview links.
- Career: company blocks with work-arrangement badge, roles with dates and
  bullets, link to company site.
- Contact: validated form (react-hook-form + zod), toast feedback,
  stubbed API route ready for Resend.

### Shared

- Header with nav and Settings menu (theme: light/dark/system).
- Footer with copyright and nav links.
- Custom 404 page.

## Scope

### In Scope

- English only (single language, no i18n layer).
- Static content from `src/data`.
- Contact form UI with a stubbed send endpoint.

### Out of Scope

- Email delivery (activates later with a Resend API key).
- Blog, CMS, analytics, second language.
- The `scraper/` module (dormant; see architecture.md).

## Success Criteria

1. All five routes render with correct personal data.
2. Theme toggle works across light, dark and system.
3. Projects pagination works beyond 10 items.
4. Contact form validates and shows success/error toasts.
5. Production build passes with no errors.
