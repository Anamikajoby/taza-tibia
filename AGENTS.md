<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

# Taza Tibia — Agent Guide

## Project Purpose
**Taza Tibia** is a fictional café web application showcasing a menu with category filtering, shopping basket & demo checkout, table reservations with slot capacity checking, demo order tracking, guest feedback, and contact details with an embedded map. All persistence is client-side via `localStorage`.

## Tech Stack
- **Framework:** Next.js `16.5.3` (App Router, Turbopack, `cacheComponents: true`, `partialPrefetching: true`)
- **UI:** React `19.3.1`, TypeScript `5`, Tailwind CSS `4.3.3` + custom design tokens in `app/globals.css`
- **Fonts:** `DM_Sans` and `Playfair_Display` via `next/font/google`
- **Lint:** ESLint `10` (`eslint-config-next`)

## Folder Structure
- `app/` — App Router routes (`/`, `/menu`, `/cart`, `/reservation`, `/track-order`, `/feedback`, `/contact`), `layout.tsx`, `template.tsx`, `error.tsx`, `not-found.tsx`, `globals.css`
- `components/` — Reusable UI & client state (`AppProvider.tsx`, `Header.tsx`, `Footer.tsx`, `ScrollReveal.tsx`, `EmptyState.tsx`, `ErrorFallback.tsx`, `Skeleton.tsx`)
- `lib/data.ts` — Shared types, `products` catalog, constants (`DELIVERY_FEE`, `SLOT_CAPACITY`), and SSR-safe `localStorage` helpers
- `public/` — Static assets
- `agent-tasks/` — Focused step-by-step guides for common tasks

## Commands
- `npm run dev` — Start local dev server
- `npm run build` — Type-check and build for production
- `npm run start` — Serve production build
- `npm run lint` — Run ESLint

## Style & Accessibility Rules
- Reuse CSS custom properties (`--bg`, `--surface`, `--surface2`, `--text`, `--muted`, `--accent`, `--accent-dark`, `--border`, `--shadow`) so light and dark (`body.dark`) modes stay consistent.
- Use `next/link` for internal links and `target="_blank" rel="noopener noreferrer"` for external links.
- Use `next/image` with `sizes`, descriptive `alt`, and `loading="lazy"` for non-hero images.
- Keep one `<h1>` per page with logical heading order (`h1` → `h2` → `h3`).
- Respect `prefers-reduced-motion: reduce` for all animations and transitions.

## Do Not Touch
- `node_modules/`, `.next/`, and the auto-generated `BEGIN:nextjs-agent-*` blocks above.
- `next-env.d.ts` (auto-managed by Next.js).
- Avoid calling `new Date()` directly in Client Component render paths when `cacheComponents: true` is enabled—read it in `useEffect` or event handlers instead.
