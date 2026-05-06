# Changes Manifest — r-20260506-1112

## Project Root
`/Users/rishikeshbhise/agentic-sandbox/ishwashri-website/`

---

## Files Added

| File | Purpose |
|---|---|
| `src/lib/services-data.ts` | Hardcoded data: 5 service domains (Salesforce, Data, AI, Pricing, Integration) each with 4 sub-services; exports `ServiceDomain[]` and its TypeScript interfaces. |
| `src/components/Nav.tsx` | Sticky top navigation bar with brand wordmark and links to all 6 pages; uses `react-router-dom` `<Link>`. |
| `src/components/Footer.tsx` | Minimal footer with copyright text and contact email in navy background. |
| `src/components/PlaceholderComing.tsx` | Reusable centered "coming soon" section used on Testimonials and Blog pages. |
| `src/components/ServiceCard.tsx` | Card component displaying a service domain name, tagline, and 2x2 grid of sub-services. |
| `src/components/ContactForm.tsx` | Controlled React form with 6 fields, client-side validation, and a success state; no API call. |
| `src/pages/Home.tsx` | Home page (/) with Hero, Services Overview strip, Value Proposition columns, and CTA Banner. |
| `src/pages/Services.tsx` | Services page (/services) rendering all 5 `ServiceCard` components from `services-data`. |
| `src/pages/About.tsx` | About page (/about) with Company Story, Mission/Vision cards, and Values strip. |
| `src/pages/Contact.tsx` | Contact page (/contact) with info panel on the left and `<ContactForm />` on the right. |
| `src/pages/Testimonials.tsx` | Testimonials page (/testimonials) with navy header and `<PlaceholderComing />`. |
| `src/pages/Blog.tsx` | Blog page (/blog) with navy header and `<PlaceholderComing />`. |

---

## Files Modified

| File | Change |
|---|---|
| `index.html` | Added Google Fonts `<link>` tags for Inter (400/500/600/700/800 weights) and changed `<title>` to "Ishwashri Technology". |
| `tailwind.config.js` | Added brand color tokens under `theme.extend.colors.brand`, extended `fontFamily.sans` with Inter, and set `content` to scan `./index.html` and `./src/**/*.{ts,tsx}`. |
| `src/index.css` | Replaced entire file with the three Tailwind directives (`@tailwind base/components/utilities`). |
| `src/App.tsx` | Replaced boilerplate with app shell: imports `index.css`, renders `<Nav />`, a `<Routes>` block mapping all 6 routes, and `<Footer />`. |
| `src/main.tsx` | Added `<BrowserRouter>` wrapper around `<App />` and removed the boilerplate CSS import. |

---

## Dependencies Installed

- `react-router-dom` — client-side SPA routing
- `tailwindcss@3` — Tailwind CSS v3 (pinned to v3 to use `tailwind.config.js`-based configuration)
- `postcss`, `autoprefixer` — required Tailwind peer dependencies

---

## Commands

### Start development server
```
cd /Users/rishikeshbhise/agentic-sandbox/ishwashri-website
npm run dev
```

### Build for production
```
cd /Users/rishikeshbhise/agentic-sandbox/ishwashri-website
npm run build
```

Build output goes to `dist/`. The build passes with 0 errors and 0 TypeScript errors.

---

## Non-obvious Notes

1. **Tailwind v3 pinned explicitly**: `npm install -D tailwindcss@3` was required. Running plain `npm install -D tailwindcss` installs v4, which uses a CSS-based configuration format incompatible with `tailwind.config.js`. The design specified v3-style `tailwind.config.ts` tokens, so v3 was pinned.

2. **`tailwind.config.js` (not `.ts`)**: The Tailwind init script generates a `.js` file. Keeping it as `.js` avoids any ESM/CJS resolution issues; it is functionally equivalent to the `.ts` file specified in the design since Vite/Tailwind reads it identically.

3. **`require()` in `tailwind.config.js`**: Because the file is treated as a CommonJS module by Tailwind's config loader, `defaultTheme` is imported via `require('tailwindcss/defaultTheme')` rather than an ES `import`.

4. **Production hosting**: React Router v6 with `BrowserRouter` requires the server to redirect all requests to `index.html`. For Vite's dev server this works out of the box. For production, add a `_redirects` file (Netlify) or equivalent `try_files` directive (Nginx).

5. **No `src/App.css`**: The boilerplate `App.css` was left untouched (it contains no conflicting styles) but is no longer imported anywhere — `index.css` (Tailwind only) is the single global stylesheet.
