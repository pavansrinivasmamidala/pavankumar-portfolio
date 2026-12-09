# Pavan Kumar — front-end portfolio

[![CI](https://github.com/pavansrinivasmamidala/pavankumar-portfolio/actions/workflows/ci.yml/badge.svg)](https://github.com/pavansrinivasmamidala/pavankumar-portfolio/actions/workflows/ci.yml)

**Live:** https://pavankumar-portfolio-virid.vercel.app (the Vercel production URL of the `pavankumar-portfolio` project). The final address is https://pavankumar.work once the domain is bought and pointed at Vercel — see [Custom domain](#custom-domain-pavankumarwork).

The portfolio of Pavan Kumar, Senior Front-End Engineer (React · Angular · TypeScript). The direction is **“Built to spec”**: a front-end engineer’s site should prove the craft rather than describe it. It showcases three projects — [Ally UI](https://github.com/pavansrinivasmamidala/ally-ui), [Larkspur Health](https://github.com/pavansrinivasmamidala/larkspur-portal) and [TaskFlow](https://github.com/pavansrinivasmamidala/taskflow) — each with a case study and a spec sheet of real, dated measurements. Press <kbd>I</kbd> anywhere to turn on **Inspect mode** and see the page’s own components, ARIA roles and spacing; the footer shows the page’s live Core Web Vitals, measured in your browser.

![Home page, light theme](docs/screenshot.png)

<details>
<summary>Case study, dark theme</summary>

![Larkspur Health case study, dark theme](docs/screenshot-dark.png)

</details>

## Stack

|               |                                                                          |
| ------------- | ------------------------------------------------------------------------ |
| Framework     | Next.js 16 (App Router, Cache Components, static prerendering), React 19 |
| Language      | TypeScript (strict)                                                      |
| Styling       | Tailwind CSS 4, design tokens as CSS variables                           |
| Type          | Geist Sans + Geist Mono via `geist` / `next/font` (self-hosted)          |
| Field metrics | `web-vitals` (live LCP / CLS / INP readout)                              |
| Social images | `next/og` (`opengraph-image.tsx` per route)                              |
| Unit tests    | Jest, Testing Library, jest-axe                                          |
| E2E tests     | Cypress, cypress-axe, cypress-real-events                                |
| Budgets       | Lighthouse CI                                                            |
| Quality       | ESLint (`eslint-config-next`), Prettier, GitHub Actions                  |

## Pages

- `/` — hero, selected work (three project cards with spec sheets), experience timeline (Elevance Health, Accenture, TCS), skills, principles, contact.
- `/work/ally-ui`, `/work/larkspur-portal`, `/work/taskflow` — case studies: problem, what was built, key decisions, accessibility, performance, testing, stack and spec sheet, plus “Live site” and “View code”.
- `/colophon` — how the site is built, the Inspect-mode idea, budgets and this site’s own measured Lighthouse scores.
- Custom 404 (“Not to spec.”), `sitemap.xml`, `robots.txt`, JSON-LD `Person` (name and job title only), PK monogram favicon and Apple touch icon, OG images for every page, and a print stylesheet that turns `/` into a one-page summary.

## Signature features

| Feature                  | Where                                                  | How it stays accessible                                                                                                                                                                                                                                                                                                                    |
| ------------------------ | ------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Inspect mode**         | `src/components/InspectMode.tsx`, `src/lib/inspect.ts` | Off by default. Real toggle button (`aria-pressed`, `aria-keyshortcuts="I"`), <kbd>I</kbd> to toggle (ignored while typing), <kbd>Esc</kbd> to exit. Announced once via a polite live region. Outlines, labels and the 12-column grid overlay are `aria-hidden`. Role, accessible name, size, padding and gaps are read live from the DOM. |
| **Spec sheets**          | `src/components/SpecSheet.tsx`                         | Semantic `<dl>`. “—” has a screen-reader text of “Not measured yet”. Each value carries a `<time>` with the date it was measured, an optional note (a breakdown or range) and the sheet says where the numbers come from.                                                                                                                  |
| **Live vitals**          | `src/components/VitalsReadout.tsx`                     | `web-vitals` is imported after hydration so it never competes with the page it measures. Not a live region, so it never interrupts.                                                                                                                                                                                                        |
| **Focus as ornament**    | `src/app/globals.css`                                  | 3 px international-orange ring, 4 px offset, plus a 2 px ink hairline so it passes 3:1 on every surface; a 160 ms settle animation that is removed under reduced motion.                                                                                                                                                                   |
| **Light/dark, no flash** | `src/components/ThemeScript.tsx`, `src/lib/theme.ts`   | Follows the system; the toggle is remembered in `localStorage`. An inline script inserted with `useServerInsertedHTML` applies the saved theme in `<head>` before first paint, outside React’s hydrated tree.                                                                                                                              |

## Content

Everything on the site comes from typed files in `src/content/`:

- `projects.ts` — the three projects: copy, stack, links and the **spec sheet**. A stat is either `unmeasured` (renders “—”) or `measured(value, "YYYY-MM-DD", { qualifier?, note?, display? })`; a unit test fails if a value has no date. The current Lighthouse numbers were measured on 2026-12-09 against each project’s live deployment, and each sheet says which figures are live and which come from the project’s own test and build runs.
- `profile.ts` — resume facts: title, positioning line, experience, education, skills and principles.
- `measurements.ts` — this site’s own Lighthouse scores and budgets (shown on `/colophon`).
- `site.ts` — URLs and contact links, from env vars.

Rules this repo follows (from the shared build plan): no invented metrics, clients or testimonials; work at Elevance Health is described in words only (no screenshots, code or internal names); Larkspur Health is presented as an independent demo with synthetic data. Project screenshots are labelled placeholder frames until each project is live.

## Environment variables

All optional. Copy `.env.example` to `.env.local` for local development; set real values in Vercel → Project → Settings → Environment Variables (Production and Preview). They are read at build time, so **redeploy after changing them**.

| Variable                    | Default                            | Used for                                       |
| --------------------------- | ---------------------------------- | ---------------------------------------------- |
| `NEXT_PUBLIC_PORTFOLIO_URL` | `https://pavankumar.work`          | canonical URLs, sitemap, robots, OG image URLs |
| `NEXT_PUBLIC_UI_URL`        | `https://ui.pavankumar.work`       | Ally UI “Live site”                            |
| `NEXT_PUBLIC_PORTAL_URL`    | `https://portal.pavankumar.work`   | Larkspur Health “Live site”                    |
| `NEXT_PUBLIC_TASKFLOW_URL`  | `https://taskflow.pavankumar.work` | TaskFlow “Live site”                           |
| `NEXT_PUBLIC_CONTACT_EMAIL` | unset → hidden                     | email link in Contact                          |
| `NEXT_PUBLIC_LINKEDIN_URL`  | unset → hidden                     | LinkedIn link in Contact (must be `https://`)  |

Until the domain is bought, set the four URL variables to the projects’ Vercel URLs (never hard-code a `vercel.app` URL in the code). GitHub is always shown; there is no phone number or city anywhere.

## Run it

Requires Node.js 20.9+ (CI uses the version in `.nvmrc`).

```bash
npm ci
npm run dev        # http://localhost:3000
npm run build && npm start
```

## Test it

```bash
npm run lint         # ESLint
npm run format:check # Prettier
npm run typecheck    # tsc (app) + tsc (Cypress)
npm test             # Jest + Testing Library + jest-axe (38 tests)
npm run build
npm run e2e          # starts the production build on :3330 and runs Cypress headless (37 tests)
npx lhci autorun     # Lighthouse CI on :3337 against the budgets in lighthouserc.json
```

Cypress covers: zero axe violations on every page in light and dark themes, with Inspect mode on, and on the 404 page; real-keyboard tabbing (skip link, focus ring); Inspect mode (key, button, live region, Esc); theme persistence and the no-flash script; live vitals; spec sheets and case-study links; the Larkspur disclaimer; SEO files, metadata, OG images and real 404 status codes; reduced motion; and the print stylesheet.

CI (`.github/workflows/ci.yml`) runs lint, format check, typecheck, Jest, build, Cypress headless and Lighthouse CI on every push and pull request.

## Accessibility and performance notes

**Budgets** (enforced in CI): Lighthouse mobile Performance ≥ 95; Accessibility, Best Practices and SEO = 100; first-load JS ≤ 160 kB gzip; total page weight ≤ 400 kB; LCP ≤ 2.5 s; CLS ≤ 0.1; zero axe violations (WCAG 2.0/2.1 A + AA and best practices); motion under 250 ms and off under `prefers-reduced-motion`.

**Measured on the live site** on 2026-12-09 with Lighthouse 13.6 (Lighthouse CI, mobile emulation, simulated slow 4G, 4× CPU slowdown, median of 5 runs) against the production deployment at https://pavankumar-portfolio-virid.vercel.app:

| Page            | Performance      | Accessibility | Best Practices | SEO | LCP   | CLS |
| --------------- | ---------------- | ------------- | -------------- | --- | ----- | --- |
| `/`             | 99 (runs 97–100) | 100           | 100            | 100 | 0.9 s | 0   |
| `/work/ally-ui` | 100 (all 5 runs) | 100           | 100            | 100 | 0.9 s | 0   |

First-load JavaScript on `/` is 149 kB transferred, almost all of it React and the Next.js runtime; the whole page is about 320 kB. The same day, the local production build (`next start`, median of 3) scored 100 / 100 / 100 / 100 on `/`, `/work/ally-ui`, `/work/larkspur-portal` and `/colophon`. When the numbers change, update `src/content/measurements.ts` with the new date.

How it gets there: every page is a Server Component prerendered at build time; the only client components are the Inspect toggle, the theme toggle, the vitals readout and the theme script; fonts are self-hosted with `next/font`; there are no images on the critical path (OG images are generated at build time); and `web-vitals` is code-split and loaded after hydration.

Accessibility details: semantic landmarks (`banner`, `navigation`, `main`, `contentinfo`, named `region`s), a skip link, one `h1` per page and a logical heading order, a visible focus ring everywhere, AA contrast in both themes (link colour `#B23A00` on paper is 5.4:1; the orange accent is used only for focus rings, display marks and non-text accents), visually hidden text where a visual mark (“—”, ↗) would be ambiguous, unique link names on repeated “Case study / Live site / View code” links, and no content that depends on hover or motion.

## Deploy (Vercel)

The repo is ready to import. In Vercel:

1. **Add New → Project → Import** `pavansrinivasmamidala/pavankumar-portfolio`.
2. **Project name:** `pavankumar-portfolio`. **Framework preset:** Next.js. **Root directory:** `./` (repo root).
3. **Build command:** `npm run build` (default). **Install command:** `npm ci` (default `npm install` also works). **Output directory:** default.
4. **Environment variables:** add the ones in the table above (at least the four URLs if the domain isn’t live yet; email and LinkedIn if you want them shown).
5. **Deploy.**

Or from the CLI, once logged in (`npx vercel login`):

```bash
npx vercel link --yes --project pavankumar-portfolio
npx vercel env add NEXT_PUBLIC_PORTFOLIO_URL production   # repeat for each variable
npx vercel --prod
```

## Custom domain: pavankumar.work

After buying the domain, in Vercel open **pavankumar-portfolio → Settings → Domains** and add both `pavankumar.work` and `www.pavankumar.work` (set `www` to redirect to the apex). Then, at your registrar, pick **one** of:

**Option A — keep your registrar’s DNS (A + CNAME records)**

| Type  | Name  | Value                  |
| ----- | ----- | ---------------------- |
| A     | `@`   | `76.76.21.21`          |
| CNAME | `www` | `cname.vercel-dns.com` |

Vercel’s Domains page shows the exact values it expects for your project (it may show a newer, project-specific A or CNAME value); if it differs from the table, use what the dashboard shows. Remove any other A/AAAA records on `@`.

**Option B — let Vercel run DNS (nameservers)**

Set the domain’s nameservers at the registrar to `ns1.vercel-dns.com` and `ns2.vercel-dns.com`. Vercel then creates the apex and `www` records itself, and adding the subdomains below needs no further DNS work.

**The three project subdomains** (each added in its own Vercel project’s Domains page):

| Subdomain                  | Vercel project    | Record (Option A)                         |
| -------------------------- | ----------------- | ----------------------------------------- |
| `ui.pavankumar.work`       | `ally-ui`         | CNAME `ui` → `cname.vercel-dns.com`       |
| `portal.pavankumar.work`   | `larkspur-portal` | CNAME `portal` → `cname.vercel-dns.com`   |
| `taskflow.pavankumar.work` | `taskflow`        | CNAME `taskflow` → `cname.vercel-dns.com` |

Once the domain resolves, set `NEXT_PUBLIC_PORTFOLIO_URL=https://pavankumar.work` (and the three project URLs to their subdomains, or delete them to use the defaults) and redeploy. HTTPS certificates are issued automatically.

## Project structure

```
src/
  app/                 routes, metadata files (sitemap, robots, icons, OG images), globals.css
    work/[slug]/       case studies + per-project OG image
    colophon/          how the site is built
  components/          Server Components, plus InspectMode, ThemeToggle, ThemeScript, VitalsReadout (client)
  content/             typed content: projects, profile, measurements, site URLs
  lib/                 inspect, theme, vitals and OG helpers
  proxy.ts             returns a real 404 for unknown /work/* slugs before streaming starts
  __tests__/           Jest tests
cypress/e2e/           Cypress specs
lighthouserc.json      Lighthouse CI budgets
```

## Licence

[MIT](LICENSE). Geist fonts © Vercel, SIL Open Font License 1.1.
