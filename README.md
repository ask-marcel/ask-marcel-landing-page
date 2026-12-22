# www.ask-marcel.com

Marketing site for [Ask Marcel Studio](https://github.com/ask-marcel/ask-marcel-studio), the open-source macOS AI studio. Next.js 16 App Router, static export, Tailwind v4, English only, one page.

## Commands

Run from the repo root:

```bash
bun run dev
bun run lint
bun run typecheck
bun run test
bun run build
```

`build` writes static HTML to `out/`; `start` serves that directory.

## Verify

After a build, these commands must pass. CI runs this block, so it cannot go out of date.

```bash
bun run typecheck
bun run test
test -f out/index.html
```

## Gates

The hooks are in `.githooks/`. Turn them on one time in each clone:

```bash
git config core.hooksPath .githooks
```

| Where | What it checks |
|:---|:---|
| `.githooks/pre-commit` | Commit size, `package.json`, secrets, names of persons, discipline tripwires, lint of the staged files, typecheck, tests |
| `.githooks/commit-msg` | Conventional Commits |
| `.github/workflows/ci.yml` | The same gates on each commit of a pull request and of `main`, plus the full lint, the build and the JavaScript budget |
| `.github/workflows/audit.yml` | Daily: known security faults in the packages, and the age of the vendored standard |
| `.github/workflows/branches.yml` | Daily: branches that landed or are older than a day, and the GitHub settings |

The gate scripts run from the vendored standard (`.agents/skills/atelier/assets/`): this repository keeps no second copy. One gate is our own: `scripts/check-identity.sh` refuses the name of a person in a file. The standard had it until version 2.10.0. No workflow merges a pull request, and none deploys.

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
