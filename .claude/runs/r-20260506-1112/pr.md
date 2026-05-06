## Summary

This PR delivers the initial implementation of the Ishwashri Technology marketing website — a static, multi-page SPA built with React 18 + Vite + React Router v6 (v7 installed, compatible API) + Tailwind CSS v3. The site has six public pages (Home, Services, About, Contact, Testimonials, Blog) connected by a persistent top navigation bar and a shared footer. All content is hardcoded with no CMS, no database, and no API calls. The build passes `npm run build` with zero TypeScript or lint errors.

## Acceptance Criteria

- [x] AC1 — Home page with hero, services overview strip, value proposition columns, and CTA banner
- [x] AC2 — Services page listing 5 domains (Salesforce, Data, AI, Pricing, Integration) each with 4 sub-services displayed in a 2x2 card grid
- [x] AC3 — About page with company story, mission/vision cards, and values strip
- [x] AC4 — Contact page with 6-field validated form and success message (no API call)
- [x] AC5 — Testimonials page with "Coming Soon" placeholder
- [x] AC6 — Blog page with "Coming Soon" placeholder
- [x] AC7 — Persistent top nav with links to all 6 pages, sticky, brand-navy background
- [x] AC8 — Desktop-first layout (min 1024px) using fixed-column Tailwind grids and max-w-7xl containers
- [x] AC9 — No external content dependencies; all copy and data hardcoded in source files
- [x] AC10 — `npm run build` succeeds cleanly (Vite output to `dist/`)

## Files Changed

**New files added:**
- `ishwashri-website/src/lib/services-data.ts` — Hardcoded data: 5 service domains each with 4 sub-services; exports `ServiceDomain[]` with TypeScript interfaces
- `ishwashri-website/src/components/Nav.tsx` — Sticky top navigation bar with brand wordmark and links to all 6 pages
- `ishwashri-website/src/components/Footer.tsx` — Minimal footer with copyright text and contact email
- `ishwashri-website/src/components/PlaceholderComing.tsx` — Reusable "coming soon" section used on Testimonials and Blog pages
- `ishwashri-website/src/components/ServiceCard.tsx` — Card component displaying a service domain name, tagline, and 2x2 sub-service grid
- `ishwashri-website/src/components/ContactForm.tsx` — Controlled React form with 6 fields, client-side validation, and success state; no API call
- `ishwashri-website/src/pages/Home.tsx` — Home page (/) with Hero, Services Overview strip, Value Proposition columns, and CTA Banner
- `ishwashri-website/src/pages/Services.tsx` — Services page (/services) rendering all 5 ServiceCard components
- `ishwashri-website/src/pages/About.tsx` — About page (/about) with Company Story, Mission/Vision cards, and Values strip
- `ishwashri-website/src/pages/Contact.tsx` — Contact page (/contact) with info panel and ContactForm
- `ishwashri-website/src/pages/Testimonials.tsx` — Testimonials page (/testimonials) with PlaceholderComing
- `ishwashri-website/src/pages/Blog.tsx` — Blog page (/blog) with PlaceholderComing

**Modified files:**
- `ishwashri-website/index.html` — Added Google Fonts Inter link tags; set title to "Ishwashri Technology"
- `ishwashri-website/tailwind.config.js` — Added brand color tokens, extended fontFamily.sans with Inter, set content paths
- `ishwashri-website/src/index.css` — Replaced with Tailwind directives only
- `ishwashri-website/src/App.tsx` — Replaced boilerplate with Nav + Routes (6 pages) + Footer app shell
- `ishwashri-website/src/main.tsx` — Added BrowserRouter wrapper around App

## Reviewer Notes

The implementation is functionally complete and the build passes cleanly with all 10 acceptance criteria met and zero blockers. Three warnings are noted by the automated review: (W1) `tailwind.config.js` mixes CommonJS `require()` with ES Module `export default` — works today due to Tailwind's internal jiti loader but could break on a Tailwind patch upgrade; the fix is to use `import defaultTheme from 'tailwindcss/defaultTheme'` instead; (W2) `react-router-dom@7` is installed rather than the design-specified v6 — the BrowserRouter/Routes/Route/Link API surface used is still supported in v7 SPA mode so no runtime issue exists, but the version discrepancy should be a conscious decision; (W3) boilerplate `src/App.css` from the Vite scaffold was left in the repository but is not imported anywhere — safe to delete. Four lower-priority suggestions are documented in the review file.
