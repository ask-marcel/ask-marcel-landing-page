# www.ask-marcel.com

The site of [Ask Marcel](https://github.com/ask-marcel/ask-marcel), the skill that prepares your Microsoft 365 work and leaves the decisions to you. Next.js 16 App Router, static export, Tailwind v4, English only, one page.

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

The gate scripts run from the vendored standard (`.agents/skills/atelier/assets/`): this repository keeps no second copy. One gate is our own: `scripts/check-identity.sh` refuses the name of a person in a file. The standard had it until version 2.10.0. No workflow merges a pull request.

## Deploy

**Vercel publishes each push to `main` by itself**, through its connection to this repository, at https://ask-marcel-landing-page.vercel.app. It also builds a preview for each pull request, which only people with access to the Vercel project can open. It does not wait for the checks. GitHub does: `main` takes only a pull request with green `gates`, so a red change does not go online.

To go back, promote the last good deployment in Vercel, then revert the change on `main`.

`vercel.json` holds the short download addresses, for example `/download/win-x64`. They go to the downloads part of the page until a file is released, and `src/lib/release/vercel-config.test.ts` keeps them equal to the buttons on the page.

### The address of the site

The canonical address, the sitemap and the picture for shared links use `https://www.ask-marcel.com`. Today (22 December 2026) that domain and `ask-marcel.com` still go to the domain registrar, and its certificate does not match the name. The page works at the Vercel address, but a shared link shows no picture. To repair it, add both domains to the Vercel project, the second with a 308 redirect to the first, and change the DNS records to those that Vercel gives.

### The spare way: CI deploys after the gates

The jobs `preview` and `production` in `.github/workflows/ci.yml` are skipped. Use them only if Vercel must not publish by itself. In this order:

1. In the GitHub settings, make the environments `preview` and `production`, each with a secret `VERCEL_TOKEN` of its own. The owner types the secrets.
   - Restrict `production` to the branch `main` ("Deployment branches and tags", "Selected branches"). Without this, any branch of this repository can change the workflow and read the token.
   - Make two tokens, with the narrowest scope and an end date. A branch can always read the one of `preview`.
2. Set the repository variables `VERCEL_ORG_ID` and `VERCEL_PROJECT_ID`.
3. Land `"git": { "deploymentEnabled": false }` in `vercel.json`, with its test, and right after it set the variable `DEPLOY_ENABLED` to `true`. Without the first part each push is published twice. Without the second part nothing is published.

## Layout

```
app/                  routes: layout, page, robots, sitemap, icon.svg, globals.css (design tokens)
data/copy/            en.json, the single source of every text of the page
public/               logo-mark.svg, og-image.png
src/components/       design system: atoms, molecules, organisms (all styling lives here)
src/config/           page-config.tsx, from the text to the props of the components
src/lib/              text check, release state, layout wrappers, seo, hooks, utils
src/lib/play/         what the two films and the cards show, and when
src/lib/fonts/        Figtree and its licence
src/page/             home-page.tsx, the one 'use client' shell, and the parts that hold a state
```

## How a change is made

**A pull request lands by rebase, never by a merge commit.** `main` stays one straight line, so each commit on it is small and was checked. On `main`, `check-commit-range.sh` refuses a merge commit: `gates` goes red at that step, and the tests, the lint and the build after it do not run. GitHub enforces this: the rules of `main` allow only "Rebase and merge", and only after green `gates`.

- **Text**: edit `data/copy/en.json`. `src/lib/copy/check-copy.ts` refuses old product names, jargon, version numbers and the claim that data never leaves the computer. Each claim needs its proof in the claims table of `PRODUCT.md`.
- **A release**: `links.releaseFiles` in the text file is the one address of the files. The three buttons and the link to the fingerprints follow it. Today it is the test release: `https://github.com/ask-marcel/ask-marcel/releases/download/test-1`. A pre-release is never the "latest" one on GitHub, so its address needs the tag.
  - **For the first full release**, set it to `https://github.com/ask-marcel/ask-marcel/releases/latest/download`. `src/lib/release/vercel-config.test.ts` then fails until the three addresses in `vercel.json` are the same: Vercel reads that file before the build, so it cannot take them from the text file.
  - On GitHub, do not mark the full release as a pre-release: `latest` does not find one.
  - In the same pull request, change the texts that speak of a test version with no signature: the line below the first buttons, the sentence in the install film, the note beside the downloads, install step 3, and "Can I download it today?". Also the claims in `PRODUCT.md`, the date in `src/lib/utils/get-all-pages.ts`, and the tests that hold all this.
  - A platform with a `status` other than `ready` shows "Coming soon" and has no button. Set `ready` only after the file is on the release: a visitor finds a broken link before that.
- **A new section**: add the text to the catalogue, add an organism in `src/components/organisms/` or a card in `src/page/work-section.tsx`, map it in `src/config/page-config.tsx`, and render it in `src/page/home-page.tsx`.
- **Visual change**: only in `src/components/**` and the `@theme` tokens in `app/globals.css`. Routes, the page shell, `src/lib/**` and `src/config/**` never carry a class string.
- **A new route**: add it in `app/`, then add its path to `src/lib/utils/get-all-pages.ts` so the sitemap has it.
- **The date in the sitemap**: `lastModified` in `src/lib/utils/get-all-pages.ts`. Change it when the text changes.

## Conventions

This package follows the atelier standard as described in the repo root `CLAUDE.md`: Bun only, no `class` or `function` declarations, no `interface`, no `console.*`, zero lint warnings, no inline suppressions. Logic lives in `src/lib/**` and `src/config/**` and is tested with `bun test`; design-system components are prop-to-JSX maps and are not unit-tested by design.
