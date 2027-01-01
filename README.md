# KE Waves

**Raw. Real. Kenyan.**

KE Waves is a Kenyan music, culture and community platform. It discovers, amplifies and celebrates the artists shaping Kenya's sound, from Nairobi's underground to the world, through playlists, intimate live sessions, events and creative projects.

This repository contains the official KE Waves website: a single-page, mobile-first site built with Next.js.

Instagram: [@ke_waves](https://www.instagram.com/ke_waves/)

## Site sections

| Section | What it covers |
| --- | --- |
| Hero | Headline introduction to KE Waves and its mission |
| About | Who we are, our philosophy and our Nairobi roots |
| What We Do | Core pillars: discovery, live sessions, events and culture |
| Selects | KE Waves Selects, stripped-back live sessions with hand-picked emerging artists |
| Music | Curated playlists plus a track submission form for artists |
| Artists | Featured Kenyan artists with links to Spotify and Instagram |
| Events | Upcoming and past KE Waves events |
| Projects | Creative projects and collaborations |
| Community / Gallery | Photography from shows, sessions and the scene |
| The Wave | Stories and editorial features |
| Connect | Enquiry form for artists, brands, labels, venues, creatives and press |

## Tech stack

- [Next.js 16](https://nextjs.org) (App Router, Turbopack)
- React 19 and TypeScript
- Tailwind CSS v4
- Server Actions for form handling
- Lucide icons
- Vercel Analytics
- Fonts: **Anton** for headings, **Fraunces** for body text (via `next/font/google`)

## Getting started

Requires Node.js 20+ and pnpm.

```bash
pnpm install
pnpm dev
```

Then open [http://localhost:3000](http://localhost:3000).

Other scripts:

```bash
pnpm build   # production build
pnpm start   # run the production build
```

## Project structure

```
app/
  layout.tsx        Root layout, fonts and SEO metadata
  page.tsx          Assembles all page sections
  globals.css       Design tokens and global styles
  actions.ts        Server Actions for the enquiry and track submission forms
components/ke/      Site sections (hero, about, music, artists, events, ...) and shared UI
lib/content.ts      All editable site content: artists, playlists, events, projects, stories, gallery
public/images/      Logo and photography
```

## Editing content

All site content lives in `lib/content.ts`. Update these exports to change what appears on the site:

- `artists`: name, genre, bio, photo and links
- `playlists`: curated playlists
- `events`: event listings
- `projects`: creative projects
- `stories`: editorial features for The Wave
- `gallery`: community photography
- `INSTAGRAM_URL` / `INSTAGRAM_HANDLE`: social links

Images go in `public/images/` and are referenced as `/images/<file>`.

> The artist portraits and photography in this repo are placeholders. Replace them with real KE Waves photography and artist images before launch.

## Forms

The site has two forms, both handled by Server Actions in `app/actions.ts`:

- **Connect (enquiries)**: name, email, enquiry type, organisation and message
- **Track submission**: artist name, email, track title and a streaming link

Both validate input on the server and include a honeypot field to block spam bots.

> **Note:** Submissions are currently validated and logged only. They are not yet emailed or saved. To receive them, connect an email service (for example Resend) or a database (for example Neon) at the delivery hook in `app/actions.ts`.

## Deployment

The site is deployed on [Vercel](https://vercel.com). Pushes to `main` deploy to production, and other branches get preview deployments.

## License

All rights reserved. © KE Waves.
