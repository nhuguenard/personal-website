# Consulting Site Repositioning Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Reposition nickhuguenard.com from a job-search site into an Independent Consultant site whose every page leads to booking an Intro Call.

**Architecture:** One typed content module (`lib/site.ts`) holds the nav, CTA, offers and availability copy that every page reads, so the positioning lives in one place. Old routes move by permanent redirects in `next.config.ts`. The blog is local MDX via `@next/mdx`, with a typed post registry. Conversions go through one `trackConversion` helper wrapping Vercel Analytics `track`.

**Tech Stack:** Next 16.2 (App Router, `proxy.ts`, not middleware), React 19, MUI 9, `@next/mdx`, `@calcom/embed-react`, `@vercel/analytics`, Playwright (`@playwright/test`) for every test.

**Spec:** `docs/superpowers/specs/2026-12-04-consulting-site-design.md`. Vocabulary: `GLOSSARY.md`.

## Global Constraints

- AGENTS.md: this Next.js has breaking changes. Read the relevant guide in `node_modules/next/dist/docs/` before writing Next-specific code (MDX: `01-app/02-guides/mdx.md`; redirects: `01-app/03-api-reference/05-config/01-next-config-js/redirects.md`).
- Use the glossary terms in copy: Independent Consultant, Client, Engagement, Diagnostic, Intro Call, Implementation, Fractional Architect. Avoid: freelancer, gig, contractor, audit, discovery call.
- Public name of the Diagnostic: **Performance & Architecture Review**. Its only public price: **From $3,000**.
- Primary CTA label, exactly: **Book an intro call**, linking to `/book`.
- Availability line, exactly: **I take on a small number of engagements alongside a full-time architect role — typically 10–15 hours a week, with calls during business hours.** It appears only on `/book` and in the final CTA section of Home, never in a hero.
- Current role: **Senior Software Architect, MapLarge**, start year **2026** (July 2026). The Configit Principal Software Consultant role ends that same year.
- Banned on every public page (case-insensitive): `Principal Software Engineer`, `Principal Software Developer`, `principal-level`, `Staff / Principal`, `staff and principal`, `Upwork`, `freelanc`, `$150`, `View Resume`. ("Principal Software Consultant" is allowed only as the past Configit title.)
- No Project names an employer's client. No metrics anywhere for now.
- Visuals are restrained: no gradient text (`background-clip: text`), no grid overlay, and no radial "glow" backgrounds in the page shell or heroes. Keep the light/dark toggle.
- Cal link comes from `NEXT_PUBLIC_CAL_LINK` (format `user/event`), defaulting to `nick-huguenard-qpvvat` (Nick's profile; switch to `nick-huguenard-qpvvat/intro-call` once that event exists).

## Review Focus

1. **Booking embed blocked or Cal link wrong** (ad blockers often block cal.com). `/book` must still show a plain "Open the booking page" link to `https://cal.com/<calLink>` and the contact form. Pinned in Task 5.
2. **UTM query strings through redirects.** `/contact?utm_source=linkedin` must land on `/book?utm_source=linkedin`. Pinned in Task 2.
3. **Mixed-case old URLs.** `/Experience` goes through `proxy.ts` lowercasing, then a redirect, and must end on `/about` with status 200. Pinned in Task 2.
4. **Narrow phones (360px).** The floating dock with five items plus a CTA must not cause horizontal scrolling. Pinned in Task 3.
5. **Unknown blog slug.** `/blog/does-not-exist` must 404, not error. Pinned in Task 9.

---

### Task 1: Test harness and site content module

**Files:**
- Create: `playwright.config.ts`, `tests/site.spec.ts`, `lib/site.ts`
- Modify: `package.json` (scripts `test`, `test:e2e`; devDependency `@playwright/test`), `.gitignore` (`/test-results`, `/playwright-report`)

**Interfaces:**
- Produces, in `lib/site.ts`:
  - `siteConfig: { name: 'Nick Huguenard'; url: 'https://nickhuguenard.com'; role: 'Independent Consultant'; tagline: string; email: string; linkedin: 'https://www.linkedin.com/in/nickhuguenard'; github: 'https://github.com/nhuguenard'; calLink: string }` (`calLink = process.env.NEXT_PUBLIC_CAL_LINK ?? 'nick-huguenard-qpvvat'`; take `email` from the current `ContactPageClient`)
  - `primaryCta: { label: 'Book an intro call'; href: '/book' }`
  - `navItems: { label: string; href: string }[]` = Home `/`, Services `/services`, Work `/work`, About `/about`, Blog `/blog`
  - `availability: string` (exact Global Constraints text)
  - `type Offer = { id: 'diagnostic' | 'implementation' | 'fractional-architect'; name: string; summary: string; priceLabel?: string; details: string[] }` and `offers: Offer[]`. Only the diagnostic has `priceLabel: 'From $3,000'`. Its details cover: ~2 weeks; read access to code (production metrics if available) and a 60-minute kickoff; a written report ranking findings by impact and effort; a 60-minute walkthrough; implementation not included. Fractional Architect details mention ~20 hours/month.
  - `bannedPhrases: string[]` (Global Constraints list)

- [ ] **Step 1:** `npm i -D @playwright/test && npx playwright install chromium`. In `playwright.config.ts`: `testDir: 'tests'`, `baseURL: 'http://localhost:3100'`, `webServer: { command: 'npm run dev -- -p 3100', url: 'http://localhost:3100', reuseExistingServer: true, env: { NEXT_PUBLIC_TEST_HOOKS: '1' } }`, chromium project only. Scripts: `"test": "playwright test"`.
- [ ] **Step 2: Write the failing test** `tests/site.spec.ts`:
  - `navItems.map(i => i.label)` equals `['Home','Services','Work','About','Blog']`
  - `primaryCta` equals `{ label: 'Book an intro call', href: '/book' }`
  - `offers.map(o => o.id)` equals `['diagnostic','implementation','fractional-architect']`; `offers.filter(o => o.priceLabel).map(o => o.priceLabel)` equals `['From $3,000']`; `offers[0].name === 'Performance & Architecture Review'`
  - No banned phrase appears in `JSON.stringify({ siteConfig, offers, availability })`
- [ ] **Step 3:** `npm test -- tests/site.spec.ts`. Expected: FAIL (module not found).
- [ ] **Step 4:** Implement `lib/site.ts`.
- [ ] **Step 5:** `npm test -- tests/site.spec.ts`. Expected: PASS.
- [ ] **Step 6:** Commit `test: add playwright harness and site content module`.

### Task 2: Routes, redirects and sitemap

**Files:**
- Modify: `next.config.ts` (add `async redirects()`), `app/sitemap.ts`
- Move: `app/projects/*` → `app/work/` (rename the component to `WorkPageClient`; content changes come in Task 8). `app/contact/*` → `app/book/` (component `BookPageClient`; rebuilt in Task 5). Delete `app/experience/` after Task 7 has moved its data. Until then, `/experience` simply redirects.
- Create: `app/services/page.tsx` (stub `<h1>Services</h1>`, filled in Task 6), `tests/routes.spec.ts`

**Interfaces:**
- Consumes: `navItems`, `siteConfig.url` from Task 1.
- Produces: routes `/services`, `/work`, `/book`. The sitemap is built from `navItems` plus `/book` and `/resume`; Task 9 adds blog posts.

- [ ] **Step 1: Write the failing tests** `tests/routes.spec.ts`, using `request` with `maxRedirects: 0` where noted:
  - `/experience` → 308, `location` ends with `/about`. Same for `/projects` → `/work` and `/contact` → `/book`
  - `/contact?utm_source=linkedin` → `location` ends with `/book?utm_source=linkedin` (Review Focus 2)
  - Following redirects, `/Experience` ends on `/about` with status 200 (Review Focus 3)
  - `/services`, `/work`, `/book`, `/about`, `/resume`, `/playground` → 200
  - `/sitemap.xml` contains `/services`, `/work`, `/book`, `/blog` and does not contain `/experience`, `/projects`, `/contact`, `/playground`
- [ ] **Step 2:** `npm test -- tests/routes.spec.ts`. Expected: FAIL.
- [ ] **Step 3:** Implement the redirects (`permanent: true`) and the moves, then rewrite `sitemap.ts` to map routes from `navItems`. `/blog` will 404 until Task 9, which is fine. The test only checks the sitemap.
- [ ] **Step 4:** `npm test -- tests/routes.spec.ts`. Expected: PASS.
- [ ] **Step 5:** Commit `feat: consulting routes, permanent redirects, sitemap`.

### Task 3: Restrained shell (theme, nav dock, footer)

**Files:**
- Modify: `theme/theme.ts`, `components/SiteShell.tsx`, `components/floatingMenu.tsx`, `app/globals.css` if it holds glow styles
- Create: `tests/shell.spec.ts`
- Leave alone: unused legacy `components/menu.tsx`, `navigation.js`, `layout.js` (they're not imported, so they're out of scope)

**Interfaces:**
- Consumes: `navItems`, `primaryCta`, `siteConfig` from Task 1.
- Produces: the dock renders `navItems` plus a visually distinct `primaryCta` button. The footer lists `navItems` + Book + Resume, with tagline `${siteConfig.role} · .NET & SQL systems architecture and performance`.

- [ ] **Step 1: Write the failing tests** `tests/shell.spec.ts`, on `/`:
  - `getByRole('navigation', { name: 'Primary navigation' })` contains links named Home, Services, Work, About, Blog, and a link named `Book an intro call` with `href="/book"`
  - Footer contains `Independent Consultant`
  - At viewport 360×740: `document.documentElement.scrollWidth <= 360` (Review Focus 4). On phones the CTA may be icon-only with `aria-label="Book an intro call"`
  - No element in `body` has computed `background-clip: text`
- [ ] **Step 2:** `npm test -- tests/shell.spec.ts`. Expected: FAIL.
- [ ] **Step 3:** Implement. In the theme, pick one restrained accent (a deep indigo or slate-blue primary). Reduce `secondary` and `info` to neutral roles. Remove the radial-gradient page background in `SiteShell`. The dock reads `navItems` instead of its own `defaultItems`. Run the `frontend-design` skill for this restyle.
- [ ] **Step 4:** `npm test -- tests/shell.spec.ts`. Expected: PASS. Then take Playwright screenshots of `/` in light and dark mode at 1280px and 360px, and check them by eye for contrast.
- [ ] **Step 5:** Commit `feat: restrained theme and consulting navigation`.

### Task 4: Conversion tracking helper

**Files:**
- Create: `lib/analytics.ts`, `components/BookCtaButton.tsx`, `tests/analytics.spec.ts`

**Interfaces:**
- Produces:
  - `type ConversionEvent = 'book_cta_clicked' | 'intro_call_booked' | 'contact_form_submitted'`
  - `trackConversion(event: ConversionEvent, props?: Record<string, string>): void`. Calls `track` from `@vercel/analytics`. When `process.env.NEXT_PUBLIC_TEST_HOOKS === '1'`, it also pushes `{ event, props }` onto `window.__conversions` (create the array if missing).
  - `<BookCtaButton location: string variant?: 'contained' | 'outlined' size?: 'medium' | 'large' />`. A client component: an MUI `Button` linking to `primaryCta.href` with label `primaryCta.label`. On click it calls `trackConversion('book_cta_clicked', { location })`. Every later task uses this for the primary CTA. Task 3's dock CTA switches to it too.

- [ ] **Step 1: Write the failing test** `tests/analytics.spec.ts`: on `/`, click the dock's `Book an intro call`. Expect the URL to be `/book`, and `window.__conversions` to contain `{ event: 'book_cta_clicked', props: { location: 'dock' } }`.
- [ ] **Step 2:** Run it. Expected: FAIL.
- [ ] **Step 3:** Implement `lib/analytics.ts` and `BookCtaButton`, and use it in the dock with `location="dock"`. The array lives on `window`, so it survives client-side navigation.
- [ ] **Step 4:** Run it. Expected: PASS.
- [ ] **Step 5:** Commit `feat: conversion tracking for booking CTA`.

### Task 5: Book page (Cal.com embed + backup form)

**Files:**
- Modify: `app/book/page.tsx`, `app/book/BookPageClient.tsx`
- Create: `components/CalEmbed.tsx`, `tests/book.spec.ts`
- Dependency: `npm i @calcom/embed-react`

**Interfaces:**
- Consumes: `siteConfig.calLink`, `availability` (Task 1), `trackConversion` (Task 4), the existing `sendContactEmail` server action and `TurnstileWidget` (unchanged).
- Produces: `<CalEmbed calLink: string />`. A client component rendering `Cal` from `@calcom/embed-react` in month view. In `useEffect` it calls `getCalApi()` and registers `cal('on', { action: 'bookingSuccessful', callback })`, where the callback runs `trackConversion('intro_call_booked')`. Check the action name against the package's type definitions. It always renders, below the embed, a link "Open the booking page" to `https://cal.com/${calLink}` with `target="_blank"`.

- [ ] **Step 1: Write the failing tests** `tests/book.spec.ts`:
  - h1 contains `Book an intro call`. The page contains the exact `availability` text
  - The page contains the intake prompt `What system, and what's hurting?` (shown as on-page guidance next to the embed)
  - Link `Open the booking page` has `href` `https://cal.com/nick-huguenard-qpvvat`
  - With `page.route('**/cal.com/**', r => r.abort())` and `page.route('**/app.cal.com/**', r => r.abort())`, the fallback link and the form fields Name, Email, Company and Message are still visible (Review Focus 1)
  - Banned phrases are absent from `page.textContent('body')`
- [ ] **Step 2:** Run it. Expected: FAIL.
- [ ] **Step 3:** Implement. Page order: h1 + one line on what the 30-minute Intro Call covers → embed + fallback link → availability line → "Prefer to write?" + the existing form. When the form's action state turns `success`, call `trackConversion('contact_form_submitted')` once. Metadata: title `Book an intro call`, canonical `/book`. Nick sets the intake question itself in Cal.com, so it isn't done in code.
- [ ] **Step 4:** Run it. Expected: PASS.
- [ ] **Step 5:** Commit `feat: book page with Cal.com embed and backup form`.

### Task 6: Services page

**Files:**
- Modify: `app/services/page.tsx`
- Create: `app/services/ServicesPageClient.tsx` (if MUI needs a client component, follow the `*PageClient` pattern), `tests/services.spec.ts`

**Interfaces:**
- Consumes: `offers`, `BookCtaButton`.

- [ ] **Step 1: Write the failing tests:** h1 present. `Performance & Architecture Review` heading with `From $3,000` near it. Headings `Implementation` and `Fractional Architect`. Every `offers[0].details` string visible. A "How it works" sequence naming Intro Call → Performance & Architecture Review → Implementation or Fractional Architect. At least one `Book an intro call` link. Banned phrases absent. Body text contains `.NET`.
- [ ] **Step 2:** Run it. Expected: FAIL.
- [ ] **Step 3:** Implement. Give the Diagnostic its own section. Group the two follow-ons as "After the review", with no prices. Add a short "Who this is for" covering both Client types: established .NET/SQL business apps, and startup/SaaS teams. CPQ is not mentioned. Metadata title `Services`.
- [ ] **Step 4:** Run it. Expected: PASS.
- [ ] **Step 5:** Commit `feat: services page`.

### Task 7: About page (merges Experience) and Resume page copy

MapLarge start year: 2026.

**Files:**
- Modify: `app/about/page.tsx`, `app/about/AboutPageClient.tsx`, `app/resume/page.tsx`
- Create: `lib/experience.ts` (the `roles` array moved out of `ExperiencePageClient.tsx`, with `logo` made optional), `tests/about.spec.ts`
- Delete: `app/experience/`

**Interfaces:**
- Produces: `roles: { company: string; role: string; dates: string; logo?: string; summary: string; tags: string[]; highlights: string[] }[]`. First entry: `MapLarge`, `Senior Software Architect`, `2026 — Present`, no logo. Its summary is general (architecture of data-heavy systems) and claims nothing about MapLarge's clients. Configit Principal becomes `2023 — 2026`. Icons stay in the component, not the data.

- [ ] **Step 1: Write the failing tests:** `/about` contains `Senior Software Architect` and `MapLarge`, plus `Principal Software Consultant` with the Configit dates. It does not contain `Currently interested in`. It has a link to `/resume`. It has a `Book an intro call` link. Banned phrases absent. `/resume` has no banned phrases, and its h1 does not contain `Principal`.
- [ ] **Step 2:** Run it. Expected: FAIL.
- [ ] **Step 3:** Implement. About = short bio as an Independent Consultant + "How I work" principles (keep the existing ones that fit) + an experience timeline from `roles` + a resume link + the CTA. Mention CPQ/product-configuration experience in the Configit entries only. Rewrite the Resume page h1/description to the new role without "Principal".
- [ ] **Step 4:** Run it. Expected: PASS.
- [ ] **Step 5:** Commit `feat: about page with real titles; drop experience route`.

### Task 8: Work page reframe

**Files:**
- Modify: `app/work/page.tsx`, `app/work/WorkPageClient.tsx`
- Create: `tests/work.spec.ts`

- [ ] **Step 1: Write the failing tests:** h1 present. The three existing Project titles (CI/CD standardisation, data-heavy processing refactor, support tickets → system-level resolution) are visible. Each has `Problem`, `Approach` and `Result` labels. No `%` or `×` characters in Project text (no metrics yet). `Book an intro call` link. Banned phrases absent. Metadata title `Work`, canonical `/work`.
- [ ] **Step 2:** Run it. Expected: FAIL.
- [ ] **Step 3:** Implement by restructuring the existing Project data into `{ title, context, problem, approach, result, tags }`. Results stay qualitative.
- [ ] **Step 4:** Run it. Expected: PASS.
- [ ] **Step 5:** Commit `feat: work page with problem/approach/result projects`.

### Task 9: Blog (MDX) and first post

**Files:**
- Modify: `next.config.ts` (wrap with `createMDX`; add `pageExtensions` per the Next MDX guide), `app/sitemap.ts`
- Create: `mdx-components.tsx` (maps h1–h3, p, a, ul, code, pre to MUI-styled elements), `lib/posts.ts`, `content/blog/diagnosing-a-slow-dotnet-sql-system.mdx`, `app/blog/page.tsx`, `app/blog/[slug]/page.tsx`, `tests/blog.spec.ts`
- Dependencies: `npm i @next/mdx @mdx-js/loader @mdx-js/react @types/mdx`

**Interfaces:**
- Produces:
  - `type PostMeta = { slug: string; title: string; description: string; date: string /* YYYY-MM-DD */ }`
  - `posts: PostMeta[]` (newest first) and `getPost(slug: string): PostMeta | undefined`
  - Each post lives at `content/blog/${slug}.mdx`. The registry is the source of truth for listing and metadata, with no frontmatter. `[slug]/page.tsx` uses `generateStaticParams` from `posts`, `export const dynamicParams = false`, `generateMetadata` from `getPost`, and `await import(\`@/content/blog/${slug}.mdx\`)`.

- [ ] **Step 1: Write the failing tests** `tests/blog.spec.ts`:
  - Every `posts[i].slug` has a file `content/blog/<slug>.mdx`, and every `.mdx` file there has a registry entry (`fs.readdirSync`)
  - `/blog` lists every post title as a link to `/blog/<slug>`
  - `/blog/diagnosing-a-slow-dotnet-sql-system` returns 200, its h1 equals the registry title, and it ends with a `Book an intro call` link
  - `/blog/does-not-exist` returns 404 (Review Focus 5)
  - `/sitemap.xml` contains `/blog/diagnosing-a-slow-dotnet-sql-system`
- [ ] **Step 2:** Run it. Expected: FAIL.
- [ ] **Step 3:** Implement the MDX wiring and routes. Add `Blog` to the sitemap from `posts`.
- [ ] **Step 4:** Write the first post (about 900–1,400 words), titled "How I diagnose a slow .NET and SQL system". Structure: start from the symptom, not the code → measure before changing anything (APM/logs, SQL query plans, wait stats) → the usual suspects (N+1 data access, missing or misused indexes, chatty integrations, synchronous work that should be queued, caching gone wrong) → ranking fixes by impact versus effort → what a written findings report looks like. End with a short bridge to the Performance & Architecture Review and the CTA. No metrics, no employer or client names. Run `npm test -- tests/blog.spec.ts`. Expected: PASS.
- [ ] **Step 5:** Commit `feat: MDX blog with first post`.

### Task 10: Home page rewrite

**Files:**
- Modify: `app/HomePageClient.tsx`, `app/page.tsx`
- Create: `tests/home.spec.ts`

**Interfaces:**
- Consumes: `offers`, `availability`, `posts`, `BookCtaButton`, the Project data from Task 8 (import its titles; don't duplicate).

- [ ] **Step 1: Write the failing tests:**
  - h1 is visible (not the current visually-hidden h1) and equals `I make slow, fragile .NET and SQL systems fast and dependable again.`
  - Hero contains `Independent Consultant` and a `Book an intro call` link plus a `See services` link to `/services`
  - The hero does **not** contain the availability text. The page's final CTA section does
  - Sections, in order: hero → "Who I help" (both Client types) → Performance & Architecture Review teaser with `From $3,000` → selected Work (links to `/work`) → latest post (links to `/blog/<slug>`) → final CTA
  - Banned phrases absent. No `background-clip: text`
- [ ] **Step 2:** Run it. Expected: FAIL.
- [ ] **Step 3:** Implement. Hero subcopy: `I'm Nick Huguenard, an independent consultant and software architect. I help established businesses and growing SaaS teams find what's slowing their systems down, and fix it.` Remove the "Current Focus" card, the gradient text and the grid overlay. In `app/page.tsx`, metadata title is `Independent Consultant · .NET & SQL Architecture and Performance`. JSON-LD `Person.jobTitle` = `Independent Consultant`, and `description` is rewritten without banned phrases.
- [ ] **Step 4:** Run it. Expected: PASS.
- [ ] **Step 5:** Commit `feat: consulting home page`.

### Task 11: Site-wide metadata, OG image, final sweep

**Files:**
- Modify: `app/layout.tsx` (default title `Nick Huguenard | Independent Consultant`, descriptions, openGraph/twitter text), `app/opengraph-image.tsx` (name + `Independent Consultant` + `.NET & SQL systems architecture and performance`, flat background with no gradient glow)
- Create: `tests/sweep.spec.ts`

- [ ] **Step 1: Write the failing test** `tests/sweep.spec.ts`. For each of `/`, `/services`, `/work`, `/about`, `/blog`, `/book`, `/resume`: status 200, no banned phrase in body text, `<title>` or meta description, no `background-clip: text`, and at least one link to `/book`. `/opengraph-image` returns 200 `image/png`.
- [ ] **Step 2:** Run it. Expected: FAIL (layout metadata still says Principal).
- [ ] **Step 3:** Implement the metadata and OG changes.
- [ ] **Step 4:** `npm test && npm run lint && npm run build`. Expected: all pass, with no type errors.
- [ ] **Step 5:** Commit `feat: consulting metadata and OG image`.

---

## Needs Nick (outside the code)
- A Cal.com account with a 30-minute "Intro Call" event and the intake question "What system, and what's hurting?". Set `NEXT_PUBLIC_CAL_LINK` in Vercel.
- An updated `public/nick_huguenard_resume.pdf`. It still says Principal Software Developer at Configit (2023–Present), and it also publishes a phone number.
