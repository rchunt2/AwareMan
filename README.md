# BJ McKay Integrated Leadership

Public website for BJ McKay's integrated leadership work, including leadership messaging, an updateable Sanity blog, media, speaking information, and contact.

## Tech Stack

- Vite
- React
- TypeScript
- Tailwind CSS
- Sanity Content Lake
- Portable Text

## Run Locally

**Prerequisite:** Node.js

1. Install dependencies:

   ```bash
   npm install
   ```

2. Start the development server:

   ```bash
   npm run dev
   ```

   The Vite server is configured for port `3000`.

## Project Commands

- `npm run dev` - Start the local development server.
- `npm run start` - Start the local development server.
- `npm run build` - Build production files.
- `npm run lint` - Run the TypeScript type check.

## Project Structure

- `App.tsx` - Main app composition and page section order.
- `components/` - Site sections and the blog archive/article views.
- `sanity/` - Sanity client, image helper, and GROQ queries.
- `public/` - Static public assets and the GoDaddy route fallback.
- `dist/` - Production build output.
- `.env.example` - Example local environment configuration.

## Content Editing

- Editors publish posts and YouTube links at `https://aware-man.sanity.studio`.
- The landing page displays the three newest posts.
- `/blog` lists every published post and `/blog/{slug}` displays an article.
- `VITE_SANITY_PROJECT_ID` and `VITE_SANITY_DATASET` are public identifiers, not secrets.

## Maintenance Notes

- Preserve the professional, practical, leadership-focused voice.
- Keep contact and speaking information easy to find on mobile.
- Run TypeGen from the sibling `studio-aware-man` project after changing schemas or GROQ queries.
- Review social links before publishing, especially any placeholder `#` links.

## Deployment Notes

The production site is deployed to GoDaddy cPanel. Upload the contents of `dist/`, including `.htaccess`.

### Claude inventory insights

The inventory calls `/api/discernment.php`, which is copied into `dist/api/` during the Vite build. The endpoint keeps the Anthropic key server-side, validates the six-domain payload, rate-limits sessions, and requests schema-constrained JSON from Claude.

Copy `deployment/claude-config.example.php` to `~/claude-config.php` in the GoDaddy account (one level outside `public_html` for a primary domain), insert the real API key, and keep permissions restricted. Never put the key in a `VITE_` variable or anywhere inside `public_html`.
