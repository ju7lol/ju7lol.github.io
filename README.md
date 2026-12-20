# ju7lol — Developer Portfolio

Soft Futurism / Liquid Glass / Silver. Static site built with [Astro](https://astro.build) 7 and
TypeScript. No UI framework runtime: every section is an Astro component and motion is handled by a small
vanilla TypeScript module.

## Themes

- White–silver–grey base with a graphite dark theme. Pastel colours are accents only (section dots,
  capability icons, architecture nodes, hero toggles, contribution icons).
- All neutrals are tokens in `src/styles/tokens.css` defined with `light-dark()`; switching theme only
  changes `color-scheme` on `<html>` (`data-theme="light" | "dark"`).
- The header toggle stores the choice in `localStorage`; without a stored choice the site follows the
  system preference. An inline script applies the theme before first paint (no flash).
- The RORI interface concept is pinned to `color-scheme: light` because it depicts the product's light UI.

## Requirements

- Node **22.24.0** (see `.nvmrc`; Astro 7 requires `>=22.23.4`)
- npm 10+

## Commands

| Command           | Action                                            |
| ----------------- | ------------------------------------------------- |
| `npm install`     | Install dependencies                              |
| `npm run dev`     | Dev server at `http://localhost:4321`             |
| `npm run check`   | Type-check `.astro` and `.ts` files               |
| `npm run build`   | Type-check, then build the static site to `dist/` |
| `npm run preview` | Serve the production build locally                |
| `npm audit`       | Should report 0 vulnerabilities                   |

### Dependency notes

- `typescript` stays on 6.x because `@astrojs/check` declares a peer range of `^5 || ^6`.
- `package.json` → `overrides.svgo` raises `css-select` / `css-what` (used by Astro's SVG optimizer) to
  patched majors. This resolves the moderate `css-what` advisory without downgrading Astro. Remove the
  override once `svgo` ships with those versions itself.

## Where things live

```
src/
  data/
    site.ts          Identity, production URL, SEO copy and contact channels (single source of truth)
    projects.ts      Selected Work / case-study content, screenshots and screenshot slots
  i18n/en.ts         All interface copy (add es.ts with the same shape to translate)
  lib/seo.ts         JSON-LD builders (Person, WebSite, CreativeWork)
  pages/
    index.astro      Home
    work/[slug].astro  Case study pages (one per project)
    robots.txt.ts    robots.txt (adds the sitemap line once a URL is configured)
  styles/            tokens.css (design tokens), global.css (base, glass, buttons, reveals)
  components/
    hero/  sections/  layout/  ui/
    work/            ProjectFeature, ProjectStage, ProjectVisual, ProjectLayers, CaseGallery, MediaBadge
  scripts/           motion.ts, navigation.ts, capabilities.ts
public/              favicon.svg, og.png (1200×630 social preview)
```

## Identity & SEO checklist

Everything lives in `src/data/site.ts`. Empty values are never rendered in production, and nothing is
invented. The build prints a warning listing the fields that are still empty.

| Field                    | Enables                                                              |
| ------------------------ | -------------------------------------------------------------------- |
| `person.name`            | Display name, `<meta name="author">`, Person structured data         |
| `person.handle`          | Fallback display name (currently `ju7lol`, provisional)              |
| `url` (https)            | Canonical, `og:url`, absolute `og:image`, sitemap, robots sitemap line, WebSite JSON-LD |
| `email`                  | Primary "Get in touch" action and footer link (set)                  |
| `socials.*.url`          | Contact links, footer links and `sameAs` in structured data          |
| `seo.twitterHandle`      | `twitter:site` / `twitter:creator`                                   |

Until a contact channel exists, the contact section shows "Contact details coming soon" instead of a
broken link.

## Replacing the RORI interface concept with real screenshots

1. Save captures under `src/assets/work/rori/` (suggested names are listed in `mediaSlots` in
   `src/data/projects.ts` and shown as dashed slots on `/work/rori/` in dev).
2. Import them in `projects.ts` and add them to `screenshots`:
   ```ts
   import webAccess from '../assets/work/rori/web-access.png';
   // …
   screenshots: [{ platform: 'web', src: webAccess, alt: 'RORI web platform — access control view' }],
   ```
3. The home stage and the case-study gallery switch from the "Interface concept" badge to
   "Product screenshot" automatically. Astro optimizes the images at build time.

## Motion rules

- Only `transform`, `translate`, `opacity` and `clip-path` animate; no layout properties or filters in loops.
- One shared `requestAnimationFrame` loop that sleeps when nothing moves.
- Continuous CSS loops pause while their section is offscreen (`[data-anim-scope]` → `.is-paused`).
- Pointer effects (tilt, light, sheen, magnetic CTA) run only on fine pointers.
- `prefers-reduced-motion: reduce` disables ambient motion, parallax and reveals (content shows immediately).
- Without JavaScript all content is visible; reveal styles only apply under `html.js`.

## Deployment notes (not deployed)

The output in `dist/` is fully static and can be served by any static host. Before publishing:

1. Set `url` (and the remaining identity fields) in `src/data/site.ts`, then rebuild.
2. Configure security headers on the host, for example:
   - `Content-Security-Policy: default-src 'self'; img-src 'self' data:; style-src 'self' 'unsafe-inline'; script-src 'self' 'unsafe-inline'; font-src 'self'; frame-ancestors 'none'; base-uri 'self'`
     (Astro inlines small scripts/styles; tighten with hashes if the host supports it)
   - `Strict-Transport-Security: max-age=31536000; includeSubDomains`
   - `X-Content-Type-Options: nosniff`
   - `Referrer-Policy: strict-origin-when-cross-origin`
   - `Permissions-Policy: camera=(), microphone=(), geolocation=()`
3. Cache `/_astro/*` as immutable (`Cache-Control: public, max-age=31536000, immutable`).
