# www.ask-marcel.com

Marketing site for [Ask Marcel Studio](https://github.com/vdelacou/ask-marcel-studio), the open-source macOS AI studio. Next.js 16 App Router, static export, Tailwind v4, English only, one page.

## Commands

Run from the repo root:

```bash
bun run --filter pandaaverse-02-www-ask-marcel.com dev
bun run --filter pandaaverse-02-www-ask-marcel.com lint
bun run --filter pandaaverse-02-www-ask-marcel.com typecheck
bun run --filter pandaaverse-02-www-ask-marcel.com test
bun run --filter pandaaverse-02-www-ask-marcel.com build
```

`build` writes static HTML to `out/`; `start` serves that directory.

## Layout

```
app/                  routes: layout, page, robots, sitemap, icon.svg, globals.css (design tokens)
data/translations/    en.json, the single source of every user-facing string
public/               logo-mark.svg, og-image.png
src/components/       design system: atoms, molecules, organisms (all styling lives here)
src/config/           landing-page-config.tsx, catalog to component props
src/lib/              i18n, layout wrappers, seo, hooks, utils
src/page/             home-page.tsx, the one 'use client' shell
```

## How a change is made

- **Copy** (headlines, features, FAQ, mockup strings): edit `data/translations/en.json`. Nothing else needs to change; the config reads the catalog and the SEO metadata, sitemap and JSON-LD derive from it.
- **A new section**: add the copy to the catalog, add an organism under `src/components/organisms/`, map it in `src/config/landing-page-config.tsx`, and render it in `src/page/home-page.tsx`.
- **Visual change**: only under `src/components/**` and the `@theme` tokens in `app/globals.css`. Routes, the page shell, `src/lib/**` and `src/config/**` never carry a class string.
- **A new route**: add it under `app/`, then add its path to `src/lib/utils/get-all-pages.ts` so the sitemap covers it.

The two app windows in the hero and the privacy section are drawn in JSX (`organisms/app-window-mockup`, `organisms/settings-mockup`), not screenshotted. They are decorative and `aria-hidden`, so every claim they make visually is also written in the surrounding copy.

## Conventions

This package follows the atelier standard as described in the repo root `CLAUDE.md`: Bun only, no `class` or `function` declarations, no `interface`, no `console.*`, zero lint warnings, no inline suppressions. Logic lives in `src/lib/**` and `src/config/**` and is tested with `bun test`; design-system components are prop-to-JSX maps and are not unit-tested by design.
