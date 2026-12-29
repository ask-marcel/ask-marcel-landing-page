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

How to [change the site](docs/HOW-TO-CHANGE.md), and how it [goes online](docs/DEPLOY.md).
