# Adding a New Page

1. Create `app/<route>/page.tsx`.
2. Export `metadata` (`title` and `description`) if the page is a Server Component.
3. Wrap content in `<main>` and include a single `<h1>`, optional `.back-link`, `.eyebrow`, and `.animate-enter` / `.reveal` classes.
4. Add a route-level `error.tsx` reusing `components/ErrorFallback.tsx` and, if async/data-heavy, a `loading.tsx` using `components/Skeleton.tsx`.
5. Register the route in `components/Header.tsx` (`navItems`) if it belongs in primary navigation.
6. Run `npm run build` to verify TypeScript and prerendering.
