# Keanu Reeves Official Site

## Overview
An official event selling website for Keanu Reeves, styled with a Tesla.com-inspired aesthetic (minimal, dark, typographic) and integrated with Luma.com for event management.

## Tech Stack
- **Framework:** Next.js 16.2.0 (App Router)
- **React:** 19.2.4
- **Styling:** Tailwind CSS 4.2.0 + Radix UI (Shadcn)
- **Language:** TypeScript
- **Database:** PostgreSQL (Replit built-in) via `pg`
- **Port:** 5000

## Features
- Tesla.com-inspired design: black background, minimal typography, inverted-triangle T logo mark
- Events selling section fetching from PostgreSQL
- Ticket registration form (general & VIP tiers) with database storage
- Luma.com integration: "View on Luma" links on each event card and within the registration modal
- Responsive header with navigation and "Get Tickets" CTA

## Database Schema

### `events`
Stores all event listings with title, date, location, venue, pricing, Luma event URL, capacity, and tickets sold count.

### `ticket_registrations`
Stores user registrations with name, email, ticket type, quantity, and total amount.

## API Routes
- `GET /api/events` — Returns all events ordered by date
- `POST /api/register` — Creates a ticket registration and increments `tickets_sold`

## Project Structure
```
app/
  page.tsx           - Main page (Header, Hero, Events, About, Filmography, Contact, Footer)
  layout.tsx         - Root layout with fonts and analytics
  globals.css        - Global styles (dark theme)
  api/
    events/route.ts  - Events API
    register/route.ts - Registration API
components/
  header.tsx         - Sticky header with Tesla-style logo
  hero.tsx           - Full-screen hero with Keanu photo
  events-section.tsx - Events listing with ticket purchase modal
  about.tsx          - About section
  filmography.tsx    - Films section
  contact.tsx        - Contact section
  footer.tsx         - Footer with Luma branding
```

## Key Dependencies
- `pg` / `@types/pg` — PostgreSQL client
- `lucide-react` — Icons
- `next-themes` — Theme management
- `@vercel/analytics` — Analytics

## Luma Integration
Each event in the database has a `luma_event_url` field pointing to the corresponding Luma event page. Events display a "View on Luma" button that opens the Luma page in a new tab.
