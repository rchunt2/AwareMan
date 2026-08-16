# BJ McKay Integrated Leadership

## Purpose
Public website for BJ McKay's integrated leadership work, including leadership messaging, an updateable blog, media, speaking, and contact.

## Current Stack
- Vite
- React
- TypeScript
- Tailwind CSS
- Sanity Content Lake and Portable Text

## Common Commands
- Install dependencies: `npm install`
- Start local development: `npm run dev`
- Build production files: `npm run build`
- Type check: `npm run lint`

## Key Files And Folders
- `App.tsx` - Main app composition.
- `components/` - Page sections plus blog archive and article views.
- `sanity/` - Sanity client, image helper, and GROQ queries.
- `public/` - Static public assets.
- `dist/` - Built production output.
- `.env.example` - Example environment configuration.

## Environment Notes
- Sanity project and dataset values use Vite's public environment-variable prefix.
- No content-write token is bundled into the browser.

## Maintenance Notes
- Preserve the professional, practical, leadership-focused voice.
- Keep contact and speaking information easy to find on mobile.
- Run Sanity TypeGen after schema or query changes.

## Backlog
- [ ] Confirm current deployment target and URL.
- [ ] Document required environment variables in more detail.
- [ ] Add notes for content update workflow.
- [ ] Review README so it reflects this specific site instead of the default AI Studio template.
