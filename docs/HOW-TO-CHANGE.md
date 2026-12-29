# Change the site

How a change is made, where each thing is, and what is checked. To run the site, read the
[README](../README.md). How it goes online is in [DEPLOY.md](DEPLOY.md).

The site uses Next.js 16 App Router, static export and Tailwind v4. It is in English only. Paths on
this page start at the root of the repository.

## How a change is made

**A pull request lands by rebase, never by a merge commit.** `main` stays one straight line, so each commit on it is small and was checked. On `main`, `check-commit-range.sh` refuses a merge commit: `gates` goes red at that step, and the tests, the lint and the build after it do not run. GitHub enforces this: the rules of `main` allow only "Rebase and merge", and only after green `gates`.

- **Text**: edit `data/copy/en.json`. `src/lib/copy/check-copy.ts` refuses old product names, jargon, version numbers and the claim that data never leaves the computer. Each claim needs its proof in the claims table of `PRODUCT.md`.
- **A release**: `links.releaseFiles` in the text file is the one address of the files. The three buttons and the link to the guide follow it. It is `https://github.com/ask-marcel/ask-marcel/releases/latest/download`: always the newest full release. A new release needs no change here.
  - `src/lib/release/vercel-config.test.ts` keeps the three addresses in `vercel.json` the same: Vercel reads that file before the build, so it cannot take them from the text file.
  - On GitHub, do not mark the full release as a pre-release: `latest` does not find one.
  - The line for people who have Bun is `install.downloads.bun`. With a `status` other than `ready` there is no line. Its file is `ask-marcel-bun.zip`, since version 1.0.1.
  - A platform with a `status` other than `ready` shows "Coming soon" and has no button. Set `ready` only after the file is on the release: a visitor finds a broken link before that.
- **The plugins**: `data/plugins.json` is a copy of `catalog/index.json` of the newest public release of [ask-marcel](https://github.com/ask-marcel/ask-marcel). Copy the whole file after a release, and change nothing in it. The words around the cards are in `data/copy/plugins.json`. There, `end.idea.status` switches on the button to the form for an idea: `ready` only after the form is on GitHub. The name of the page is `navBar.links.plugins` in `data/copy/en.json`.
- **A new section**: add the text to the catalogue, add an organism in `src/components/organisms/` or a card in `src/page/work-section.tsx`, map it in `src/config/page-config.tsx`, and render it in `src/page/home-page.tsx`.
- **Visual change**: only in `src/components/**` and the `@theme` tokens in `app/globals.css`. Routes, the page shell, `src/lib/**` and `src/config/**` never carry a class string.
- **A new route**: add it in `app/`, then add its path to `src/lib/utils/get-all-pages.ts` so the sitemap has it.
- **The date in the sitemap**: `lastModified` in `src/lib/utils/get-all-pages.ts`. Change it when the text changes.

## Layout

```
app/                  routes: layout, page, robots, sitemap, icon.svg, globals.css (design tokens)
data/copy/            en.json for the first page, plugins.json for the words of /plugins
data/plugins.json     the list of plugins, a copy from the newest release
public/               logo-mark.svg, og-image.png
src/components/       design system: atoms, molecules, organisms (all styling lives here)
src/config/           page-config.tsx, from the text to the props of the components
src/lib/              text check, release state, layout wrappers, seo, count of visits, hooks, utils
src/lib/play/         what the two films and the cards show, and when
src/lib/fonts/        Figtree and its licence
src/page/             home-page.tsx, the one 'use client' shell, and the parts that hold a state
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

The gate scripts run from the vendored standard (`.agents/skills/atelier/assets/`): this repository keeps no second copy. One gate is our own: `scripts/check-identity.sh` refuses the name of a person in a file. The standard had it until version 2.10.0. No workflow merges a pull request.

## Conventions

This package follows the atelier standard as described in the repo root `CLAUDE.md`: Bun only, no `class` or `function` declarations, no `interface`, no `console.*`, zero lint warnings, no inline suppressions. Logic lives in `src/lib/**` and `src/config/**` and is tested with `bun test`; design-system components are prop-to-JSX maps and are not unit-tested by design.
