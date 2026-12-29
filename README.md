# The website of Ask Marcel

**This is the code of [www.ask-marcel.com](https://www.ask-marcel.com).** Ask Marcel is a skill for
AI agents that can start programs on your computer, like Claude, Hermes or Kimi Code (tried with
all three; in Hermes and Kimi Code only a first short use by one person). He reads your Outlook,
Teams and files, and prepares your replies, meetings and daily plan. You press send.

[Website](https://www.ask-marcel.com) · [Get Ask Marcel](https://github.com/ask-marcel/ask-marcel) · [Change the site](docs/HOW-TO-CHANGE.md)

[![The website of Ask Marcel, for contributors. A yellow Marcel with a moustache.](docs/preview.png)](https://www.ask-marcel.com)

Do you want to use Ask Marcel? You do not need this repository: go to
[the website](https://www.ask-marcel.com). This one is for a person who wants to correct or improve
the site.

## Run it on your computer

You need [Git](https://git-scm.com) and [Bun](https://bun.sh).

**1. Get the code.**

```bash
git clone https://github.com/ask-marcel/ask-marcel-landing-page.git
cd ask-marcel-landing-page
```

**2. Install the packages and turn on the checks.**

```bash
bun install
git config core.hooksPath .githooks
```

**3. Start the site,** then open <http://localhost:3000>.

```bash
bun run dev
```

This can add a file `AGENTS.md`. Leave it out of your pull request.

## Change a text

1. Open `data/copy/en.json`. It holds the texts of the site.
2. Change the sentence and save. The page in your browser follows.
3. Run `bun run test`. It refuses some words, for example a version number, technical jargon or
   "your data never leaves your computer".
4. Send a pull request. A sentence that promises something needs its proof in
   [PRODUCT.md](PRODUCT.md).

For a new section, a new look or a new download, read [Change the site](docs/HOW-TO-CHANGE.md).

## How it goes online

A pull request goes to `main` only when its checks are green. Then Vercel publishes it by itself at
[www.ask-marcel.com](https://www.ask-marcel.com). [How to go back, and the details](docs/DEPLOY.md).

## Verify

Before you send a pull request, run `bun run lint` and `bun run build`. The build writes the site to
`out/`, and `bun run start` shows that folder. Then these commands must pass. The
[checks on GitHub](.github/workflows/ci.yml) run them too.

```bash
bun run typecheck
bun run test
test -f out/index.html
```

## The Ask Marcel family

| Repository | For whom | What it is |
|:---|:---|:---|
| [ask-marcel](https://github.com/ask-marcel/ask-marcel) | Everybody: start here | The teammate who prepares your Microsoft 365 work |
| [ask-marcel-office-cli](https://github.com/ask-marcel/ask-marcel-office-cli) | Developers of AI agents | Microsoft 365 on the command line, for AI agents |
| [ask-marcel-office-sync](https://github.com/ask-marcel/ask-marcel-office-sync) | Developers, power users | Your Microsoft 365 as Markdown files, on your computer |
| **ask-marcel-landing-page** | Contributors | The website [www.ask-marcel.com](https://www.ask-marcel.com) |

## Licence and security

[MIT](LICENSE). Did you find a security problem? [Report it in private](SECURITY.md).
