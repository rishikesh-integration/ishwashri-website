# Review for r-20260506-1112

## One-Line Verdict
The implementation is functionally complete and the build passes cleanly; the only significant issue is a latent CJS/ESM conflict in `tailwind.config.js` that happens to be papered over by Tailwind's internal config loader today but could break on a Tailwind upgrade.

---

## Issues

### BLOCKER

_None._

---

### WARNING

**W1 — `tailwind.config.js` mixes CommonJS `require()` with ES Module `export default`**
- File: `tailwind.config.js:1` and `tailwind.config.js:4`
- Description: `package.json` declares `"type": "module"`, which means every `.js` file in the project is treated as ESM by Node. The file opens with `const defaultTheme = require('tailwindcss/defaultTheme');` (CJS syntax) but exports via `export default` (ESM syntax). Running `node tailwind.config.js` directly throws `ReferenceError: require is not defined in ES module scope`. The build succeeds only because Tailwind's internal config loader uses its own module system (jiti/transform) that can cope with this inconsistency, but this is an implementation detail of Tailwind v3's loader — it is not guaranteed to survive a patch upgrade of Tailwind.
- Recommended fix: Replace the `require()` call with a proper ESM import and keep `export default`:
  ```js
  import defaultTheme from 'tailwindcss/defaultTheme';
  export default { ... }
  ```
  Alternatively, rename the file to `tailwind.config.cjs` so Node treats it as CommonJS (Tailwind v3 accepts `.cjs` configs).

**W2 — `react-router-dom` v7 installed instead of v6 as specified by the design**
- File: `package.json:14`
- Description: The design specifies React Router v6. The installed package is `react-router-dom@7.15.0`. React Router v7 is a major version that introduced breaking changes (it merges Remix concepts, adds a new framework mode, and changes some API surfaces). The `<BrowserRouter>` / `<Routes>` / `<Route>` / `<Link>` APIs used in this codebase are still supported in v7's "SPA mode", so the build passes and the app works correctly today. However, shipping v7 when the design calls for v6 is a version discrepancy that should be a conscious, recorded decision, not an accidental one.
- Recommended fix: Either pin `react-router-dom` to `^6` in `package.json` and reinstall, or update the design/changes manifest to explicitly acknowledge the v7 decision and note which v7-specific features (if any) are being relied on.

**W3 — Leftover boilerplate `src/App.css` is not removed and not imported, but ships with the project**
- File: `src/App.css`
- Description: The changes manifest (note 5) states "The boilerplate `App.css` was left untouched... but is no longer imported anywhere." The file still contains 163 lines of Vite scaffold CSS (`.hero`, `#center`, `#next-steps`, etc.) that are entirely unrelated to the Ishwashri website. It does not affect the build or runtime because it is not imported, but it is misleading dead code in the repository.
- Recommended fix: Delete `src/App.css` entirely.

---

### SUGGESTION

**S1 — `react` and `react-dom` are v19, but the design specifies React 18**
- File: `package.json:5–6`
- Description: The design calls for "React 18 (via Vite react-ts template)". The installed versions are `react@19.2.5` and `react-dom@19.2.5`. React 19 is stable and backward-compatible for the patterns used here (hooks, `useState`, `useEffect`), so there is no runtime problem. This is informational.
- Recommended fix: If the project must target React 18 exactly (e.g., for compatibility with other internal packages), pin to `^18`. Otherwise, update the design document to reflect React 19.

**S2 — Phone field validation regex adds a redundant explicit space alongside `\s`**
- File: `src/components/ContactForm.tsx:51`
- Description: The implementation regex is `/^\+?[\d\s\-(). ]{7,20}$/` — the character class already contains `\s` (which matches space, tab, newline, etc.) and then also adds a literal space `' '` after the closing parenthesis. This is redundant but harmless; the functional behaviour is identical to the design spec's `/^\+?[\d\s\-().]{7,20}$/`.
- Recommended fix: Remove the duplicate space character from the character class to match the spec exactly: `/^\+?[\d\s\-().]{7,20}$/`.

**S3 — `src/main.tsx` retains the `.tsx` extension in its own import path for `App`**
- File: `src/main.tsx:4`
- Description: `import App from './App.tsx'` includes the explicit `.tsx` extension. This works in Vite (which resolves extensions explicitly), but TypeScript itself discourages including `.tsx`/`.ts` extensions in import paths for source files (it is a source-not-output path convention). The rest of the codebase omits extensions consistently.
- Recommended fix: Change to `import App from './App'` for consistency with the rest of the codebase.

**S4 — Success panel in `ContactForm` reads `formData.name` after `handleReset` could theoretically clear it**
- File: `src/components/ContactForm.tsx:94–95`
- Description: This is not actually a bug. The success panel renders `{formData.name}` while `submitted === true`. `handleReset()` (triggered by the "Send another message" button) sets `submitted = false` first, so by the time formData is reset to empty, the success panel has already unmounted. However, the order of `setFormData` and `setSubmitted` in `handleReset` (lines 86–89) puts `setFormData(initialFormData)` before `setSubmitted(false)`, which means React batches both state updates and re-renders once. During that render `submitted` is already `false`, so the form is shown (not the success panel) with blank fields — which is correct. No bug exists, but the ordering could confuse a future maintainer.
- Recommended fix: Consider swapping the order — `setSubmitted(false)` first, then `setFormData(initialFormData)` — to make the intent clearer (unmount success panel, then reset data).

---

## Checklist Against Acceptance Criteria

| AC | Status | Note |
|---|---|---|
| AC1 — Home page: hero, intro, CTAs, services strip | PASS | All four sections implemented correctly. |
| AC2 — Services page: 5 domains × 4 sub-services | PASS | Data correct, ServiceCard renders 2×2 sub-service grid. |
| AC3 — About page: story, mission/vision, values | PASS | All four sections match design spec. |
| AC4 — Contact page: 6-field form, validation, success message | PASS | All 6 fields present, validation rules correct, success UX matches spec. |
| AC5 — Testimonials: "Coming Soon" placeholder | PASS | Correct title and subtitle passed to PlaceholderComing. |
| AC6 — Blog: "Coming Soon" placeholder | PASS | Correct title and subtitle passed to PlaceholderComing. |
| AC7 — Navigation: 6 links, correct routes | PASS | All 6 links present with correct paths. |
| AC8 — Desktop layout ≥1024px | PASS | Fixed-column grids, max-w-7xl containers. |
| AC9 — No external content dependencies | PASS | All copy hardcoded, no fetch/CMS. |
| AC10 — `npm run build` succeeds | PASS | Clean build, 0 TypeScript errors, 0 lint errors. |

---

## Final Count

- **Blockers: 0**
- **Warnings: 3** (W1: tailwind CJS/ESM mix, W2: react-router-dom v7 vs spec v6, W3: leftover App.css)
- **Suggestions: 4** (S1: React 19 vs spec v18, S2: redundant space in phone regex, S3: .tsx extension in import, S4: handleReset ordering)
