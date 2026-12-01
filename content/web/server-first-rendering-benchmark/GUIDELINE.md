# Server-First Rendering Benchmark

**Level:** ⭐⭐ · **Role:** Frontend / Full-stack Engineer · **Estimate:** 2–3 weeks

Build the **same content-plus-interactive web app** (e.g. a product catalog with search, filters, a cart and a dashboard) with several rendering architectures: **client-side SPA, SSR, React Server Components, islands/partial hydration and an htmx-style hypermedia approach**, deployed at the edge and on a regular server. Measure real user-facing performance. The key question: **which rendering model gives the best Core Web Vitals for which kind of page, and at what developer cost?**

## Why it matters
- The web has swung back to **server-first** rendering in 2026 (RSC, SSR by default in Next.js, Nuxt, SvelteKit, React Router), but trade-offs are rarely measured on the same app.
- **INP** (Interaction to Next Paint) is now the Core Web Vitals responsiveness metric, and heavy hydration often hurts it.
- Performance numbers on identical features are rare, portable evidence for frontend roles.

## Skills demonstrated
Rendering strategies (CSR, SSR, SSG/ISR, RSC, streaming, islands, hypermedia), Core Web Vitals (LCP, INP, CLS), bundle analysis, caching and CDNs, edge vs regional compute, lab vs field measurement (Lighthouse CI, WebPageTest, RUM), accessibility checks.

## Scope
**MVP**
- One spec, 4 implementations: SPA (Vite + React), Next.js with RSC, Astro islands, and htmx (or another hypermedia framework) over a server-rendered backend.
- Same data API, same design, same features; a feature-parity checklist enforced by one Playwright test suite.
- Measurements: LCP, INP, CLS, TTFB, JS shipped, requests, on throttled mobile profiles, across page types (landing, listing with filters, dashboard).
- Lighthouse CI in GitHub Actions with budgets.

**Stretch**
- Edge vs single-region deployment for each variant; measure TTFB from several regions.
- Field data: a small RUM script (web-vitals library) and a week of real visits.
- Developer-cost metrics: lines of code, build time, time to add one new feature.
- Add Svelte 5 / SolidStart or Qwik as further variants.

## Architecture
```
Shared spec + data API + design tokens
        │
  ┌─────┼───────────┬──────────────┬──────────────┐
 SPA   Next.js RSC   Astro islands   htmx + server templates
  └─────┴──── same Playwright parity suite ───────┘
        │
Lighthouse CI · WebPageTest · RUM (web-vitals) ─► comparison dashboard
```

## Tech stack
React 19, Next.js (App Router), Astro, htmx, Vite, Playwright, Lighthouse CI, WebPageTest, `web-vitals`, a CDN/edge platform (Vercel, Cloudflare, Netlify), GitHub Actions.

## Milestones
1. **Week 1:** Spec, shared API, two implementations, parity tests.
2. **Week 2:** Remaining implementations, Lighthouse CI, lab measurements.
3. **Week 3:** Edge vs region, RUM, developer-cost metrics, report.

## Evaluation
| Metric | Notes |
|---|---|
| LCP, INP, CLS (p75) | Per variant × page type, mobile profile |
| JS shipped (KB, compressed) | Per page |
| TTFB by region | Edge vs single region |
| Lines of code / build time | Developer cost |
| Accessibility score | Should not regress |

## Common pitfalls
- Unequal features or data, which invalidates the comparison. Enforce parity with tests.
- Only measuring on a fast laptop. Use throttled mobile profiles and field data.
- Declaring one universal winner. Results differ by page type; say so.

## Open-source angle
- Publish all implementations and the parity suite as a benchmark others can add frameworks to.
- Contribute docs or performance fixes upstream when you find regressions.

## How to present it
- **CV:** "Built one app in 4 rendering architectures; RSC cut JS by X% and improved p75 INP by Y ms vs SPA on listing pages, while islands won on content pages."

## References
- web.dev: Core Web Vitals and INP
- React Server Components documentation; Astro islands architecture; htmx essays
- Related: `web/generative-ui-web-app`
