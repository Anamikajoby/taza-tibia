# Adding a New Component

1. Create `components/<Name>.tsx`. Default to a Server Component; add `"use client"` only when using hooks, event handlers, or browser APIs.
2. Reuse existing CSS variables from `app/globals.css` so light and dark modes work automatically.
3. Ensure interactive elements support hover, `focus-visible`, active press feedback (`scale(0.98)`), and disabled states, with minimum `44px × 44px` tap targets.
4. Use `next/image` for images and `next/link` for internal routes.
5. Type all props explicitly with TypeScript interfaces.
