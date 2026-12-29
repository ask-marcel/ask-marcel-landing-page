# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

The visitor is a **knowledge worker who spends the day in Microsoft 365**: mail in Outlook, files in OneDrive and SharePoint, meetings in the calendar, messages in Teams. They are not a developer. They come on a computer or a phone, give the page a few seconds, and want to know what this is and what it is worth to them.

They must also decide whether an AI may work in their **work** account. A wrong mail goes to a colleague, a client or a manager, so the page answers that question before it asks for anything.

Developers who read the repository are a second group. The GitHub link serves them, not the structure of the page.

## Product Purpose

Ask Marcel is a skill for a desktop AI agent. The agent becomes Marcel: he reads the visitor's Microsoft 365 work on the visitor's computer, prepares mail, slides, meetings and documents, and brings each decision ready to take.

The page makes a visitor understand this, shows how to install it, and says why it runs on their computer. Before the first full release, success is a visitor who understood and follows the work on GitHub. After it, success is an install by a visitor who knew what they installed.

## Positioning

**You own the decisions. Marcel owns the execution.**

The job of the visitor is to take the ten decisions with the most impact each day. Marcel prepares the rest: he does not send. "Ten" is a view of the working day, not a measurement: never write it as a statistic.

## Claims and their proof

Each claim on the page needs a line here. "Skill" is the folder of the skill in the `ask-marcel` repository. "Command line" is the `ask-marcel-office-cli` repository.

| Claim on the page | Proof | State |
|:---|:---|:---|
| Marcel's own commands cannot send a mail, post in Teams or invite a person | Command line: `mail-send-guard.ts` and the no-send tests | Code and tests. The agent itself is held by a written rule (skill: `references/writes.md`), and a plugin can start another program, so the page never says that he "cannot send" |
| If he gives a colleague a Planner task, Planner tells them | Command line: the option `--notify-others` | Code |
| Each kind of change starts switched off | Command line: ADR 0006 | Code and tests, with one exception that the page names: to read an attached file, he can put a temporary copy in the visitor's OneDrive, then remove it |
| He asks before a delete | Skill: `references/permissions.md` | A written rule for the agent. No code stops a delete once deletes are on, so the page calls it "his rule" |
| The visitor signs in, in a window of Edge or Chrome | Command line: `auth/README.md`, `browser-auth.ts` | Code |
| With neither Edge nor Chrome, he offers to download a browser of his own, about 300 MB | Skill: `references/browser.md` | Text. Nothing downloads before a yes. The page says it in "All steps" |
| The files are a test version with no signature, and Windows or a Mac can show a warning | `VERSION.json` in each zip has no signer. Skill: `INSTALL.md` | The page says it beside the buttons, with "Not yet tried with a real sign-in on a real Mac" |
| There is a guide, and the visitor can check the fingerprint of the file | The page of the test release on GitHub, with `READ-ME-FIRST.md` and `SHA256SUMS` | The link goes there. `test-2` is public since 28 December 2026 |
| The folder for Marcel must not be in OneDrive | Skill: the store in `.marcel/` is a copy of the mail with no encryption | Text |
| It signs in through the sign-in of Microsoft's own Teams and Microsoft 365 websites, so no new app is registered in the company | Command line: `auth/README.md`, `browser-auth.ts` | Code. The page says to ask the IT team first. Not tried with a company that blocks it |
| No server of ours, no usage data | The code of the tools calls Microsoft only. The update check reads one public file on GitHub. After a yes, his own browser is downloaded too | Read in the code |
| The website, not Marcel, counts visits and measures its speed with Vercel, with no cookies | `src/page/visit-count.tsx`. Vercel's pages on [Web Analytics](https://vercel.com/docs/analytics/privacy-policy) ("without using any third-party cookies") and [Speed Insights](https://vercel.com/docs/speed-insights/privacy-policy) (no tie to "a visitor's identity or IP address") | Code and tests. Each address goes out with no query. Vercel makes a hash of the request that changes each day, and sees the place (down to the city), the browser and the kind of device. It also gets the address of the page that the visitor came from, usually only the name of that site. So the page never says "anonymous" |
| At most once a day, when he is used, he asks GitHub if there is a newer version. GitHub sees the internet address. The visitor can switch it off | Skill: `references/update.md`, the command `update` | Code and tests. The answer in the questions has the same words as the page of the test release |
| The AI app sends what a task needs to its own company | Skill: `INSTRUCTIONS.md`, the agent reads the mail | Text |
| Replies wait in the Outlook drafts, in the visitor's style | Skill: `references/drafts.md` | Text. Quality not measured |
| A first draft of slides | Skill: `agents/document-builder.md` | Text. Without a deck tool in the agent the result is an outline. Quality not measured |
| Documents show a missing fact as a gap | Skill: `references/drafts.md` | Text |
| In the app window, he does five pieces of work: mail, a meeting, slides, open answers and one page from two files | Command line: the mail, calendar, chat and file commands. Skill: `references/one-question.md`, `references/drafts.md`, `agents/document-builder.md` | Code and text, shortened. A question gives an answer and, on request, one draft: mail, meetings and tasks. Slides and a page come only in a run, so those two talks start with "Ask Marcel, make my plan". The names, the dates and the numbers are invented, and a note below the window says so. The reply only asks: it agrees to nothing, because the decision is the visitor's. Each talk ends with something that the visitor sends or checks |
| In the install film, the app opens the zip, copies it to a folder and checks the files | Skill: `INSTALL.md`, case A, steps 6 and 7 | Text, shortened. The note below the film names what is left out: the question where to install, and the sign-in, which Microsoft asks again after about a day. The film ends with the sentence that starts the first run in a new session |
| The plan keeps time before and after a meeting. The full notes come when the visitor asks | Skill: `references/plan-commands.md`, `references/one-question.md` | Text |
| He reads and prepares private events like all others, and the title of a calendar block for one says only that it is a draft preparation, never the subject | Decision of the owner, 22 December 2026. Skill: `references/plan.md`, `agents/drafter.md`; its plan program: `plan-view.ts` | On the main branch of the skill since 22 December 2026. Code and tests for the plan. The title of the block is a written rule for the agent: no code holds it |
| He keeps a correction that he gets during the daily plan as a rule, and compares his drafts with what the visitor sent | Skill: `references/learn-loop.md` | Text |
| The four install steps, with the sentence for a zip with no signature | Skill: `INSTALL.md`, case A | **Not tried:** a zip dropped into the Code tab of the Claude desktop app |
| A plugin is one text file, off until the visitor says yes, and it can start a program | Skill: `references/plugins.md` | Text. **Not tried** by a sentence in the chat |
| From a normal chat or Cowork, Marcel's sign-in program cannot open its window on the visitor's screen | The Claude help page: Cowork runs on the servers of Anthropic | **Not tried.** Cowork can use a browser of its own in the desktop app, so the page never says that "no browser can open" |
| One mailbox, no shared mailbox | Command line: `docs/COMMANDS.md` | Documented |
| The three systems: Windows, a Mac with an Apple chip, Ubuntu or Debian | The three builds, and the Claude desktop app for Linux | On a Mac, the system blocks the program until the visitor allows it (skill: `INSTALL.md`) |

A row that says "not tried" needs one real try before the first full release. The test version is out before that.

## Never on the page

- "Your data never leaves your computer", in any wording. The AI app sends the parts that it reads to its own company.
- The name of an earlier product, or a version number.
- A download link to a file that is not on a release.
- User counts, stars, testimonials, names of customers, press, benchmarks, certificates, or a comparison with a named competitor. None exists.
- A length for the install, before someone measures it.
- Real content from an account, in a text or in a picture.

## Platform truth

- The first files are a test version: the pre-release `test-2` on GitHub. There is no full release yet, so the page never says "release" for it.
- There are three builds: Windows x64, Mac with an Apple chip, Linux x64. There is none for an Intel Mac.
- Their files must be named `ask-marcel-win-x64.zip`, `ask-marcel-macos-arm64.zip` and `ask-marcel-linux-x64.zip`, with no version, because each release has the same file names. The address of the release is in one place, `links.releaseFiles` in `data/copy/en.json`.
- No file has a signature today. Only the Windows programs are planned with one. The Mac build has had no test on a real Mac.
- The steps are written for the Claude desktop app: Code tab, Local. That tab needs a paid plan, and a planned run starts only while the app is open and the computer is awake. Checked in the Claude documentation on 2026-12-22.

## Brand Commitments

- Name: **Ask Marcel**. The agent is **Marcel**, "he", always.
- Author and copyright holder: the Ask Marcel contributors. MIT licensed.
- Existing assets: `public/logo-mark.svg`, `public/og-image.png`.
- Voice: short and warm, plain and candid. It is a marketing page and not a manual: 12 phone screens (390 by 844) at most, 13 for a visitor who asks for less motion, and 1,520 words with the closed answers.
- The names that the product had before are never used, also not in a link. `src/lib/copy/check-copy.ts` refuses them.
- English only, one page.

## Pictures

**Marcel is the only character.** He has one round head, the raised drop of the logo and a moustache. The owner chose him on 27 December 2026. He has six colours, one of his own and one for each kind of work, and five moods: awake, reading, writing, waiting for an answer, and done. All of this is one component, `src/components/atoms/marcel`. Do not add a second character.

All other pictures are drawn screens, and all are invented:

- The app window under the headline. It stands for any desktop AI app, because Marcel has no app of his own, so its title names no product. The visitor can choose one of five kinds of work.
- The install film: drop the zip, say one sentence, done. A note says that it is shortened.
- One piece of a screen on each card. The visitor can answer the decision in the first card.

The two films play only while they are on the screen, and each has a pause button. A card moves one time when it comes on the screen. A visitor who asks for less motion, or whose browser runs no script, sees the finished pictures.

The font is Figtree. Its file and its licence are in `src/lib/fonts/`, so the page asks no other server for a font.

Real screenshots need a demo mailbox with invented content. Until the owner supplies one, the page has none.

## Product Principles

1. **The promise first, then the proof.** The visitor sees who decides and who does the work before any feature.
2. **The visitor is not technical.** A step that needs a terminal is a failure of the page.
3. **Answer the fear before the ask.** What Marcel cannot do is on the page in words that a manager can repeat.
4. **Say what is not ready.** "Coming soon" is better than a button that fails.
5. **A claim without proof comes off the page.**

## Accessibility & Inclusion

WCAG 2.2 AA: 4.5:1 contrast for normal text, touch targets of 44x44 or more, full use with the keyboard and a visible focus, and `prefers-reduced-motion` respected. The page must work at 320 px without a sideways scroll.
