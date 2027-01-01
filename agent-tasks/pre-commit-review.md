# Pre-Commit Review Checklist

1. Run `npm run build` and confirm zero TypeScript, ESLint, or prerender errors.
2. Check that no `new Date()` or browser-only API (`window`, `localStorage`) runs during SSR/render of Client Components.
3. Confirm external links include `rel="noopener noreferrer"` and internal links use `next/link`.
4. Verify forms show inline validation errors only after blur or submit, and disable submit buttons with a spinner while pending.
5. Verify dark mode contrast and `prefers-reduced-motion` behavior.
6. Remove any stray debug logs or unused imports.
