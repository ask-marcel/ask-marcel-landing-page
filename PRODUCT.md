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

The page makes a visitor understand this, shows how to install it, and says why it runs on their computer. Success is an install by a visitor who knew what they installed.

## Positioning

**You own the decisions. Marcel owns the execution.**

The job of the visitor is to take the ten decisions with the most impact each day. Marcel prepares the rest: he does not send. "Ten" is a view of the working day, not a measurement: never write it as a statistic.

## Claims and their proof

Each claim on the page needs a line here. "Skill" is the folder of the skill in the `ask-marcel` repository. "Command line" is the `ask-marcel-office-cli` repository.

| Claim on the page | Proof | State |
|:---|:---|:---|
| Marcel's own commands cannot send a mail, post in Teams or invite a person | Command line: `mail-send-guard.ts` and the no-send tests | Code and tests. The agent itself is held by a written rule (skill: `references/writes.md`), and a plugin can start another program, so the page never says that he "cannot send" |
| If he gives a colleague a Planner task, Planner tells them | Command line: the option `--notify-others` | Code |
| Each kind of change starts switched off | Command line: ADR 0006 | Code and tests, with one exception that the page names: to read an attached file, he can put a temporary copy in the visitor's OneDrive, then tries to remove it. A removal can fail |
| The visitor signs in, in a window of Edge or Chrome | Command line: `auth/README.md`, `browser-auth.ts` | Code. The page says it in "All steps" |
| With neither Edge nor Chrome, he offers to download a browser of his own, about 300 MB | Skill: `references/browser.md` | Text. Nothing downloads before a yes. The page says it in "All steps" |
| Check each draft before you send it. Tell us how the sign-in works on your Mac | An AI can make mistakes. Skill: `INSTALL.md` ("Mac: Not tested") | The page says both beside the buttons. **Not tried:** a real sign-in on a real Mac. Version 1.4.0 was used with a real account on Linux, on a server with no screen |
| One line for people who have Bun: a second zip | Skill 1.0.1: `ask-marcel-bun.zip`, `docs/run-with-bun.md` | **The line shows only with the status `ready`, after 1.0.1 is public.** The page promises nothing more: this zip is not safer than the others |
| There is a guide | The page of the newest full release on GitHub, with `READ-ME-FIRST.md` | The link at the end of "All steps" goes there. It works only after 1.0.0 is public. The page does not speak of the fingerprints (decision of the owner, 29 December 2026): the page of the release has them, and `INSTALL.md` of the skill compares them |
| The folder for Marcel must not be in OneDrive | Skill: the store in `.marcel/` is a copy of the mail with no encryption | Text |
| It signs in through the sign-in of Microsoft's own Teams and Microsoft 365 websites, so no new app is registered in the company | Command line: `auth/README.md`, `browser-auth.ts` | Code. The page says to ask the IT team first. Not tried with a company that blocks it |
| No server of ours. From Marcel we receive nothing, not even usage data | The code of the tools calls Microsoft only. The update check reads one public file on GitHub. After a yes, his own browser is downloaded too | Read in the code |
| The website, not Marcel, counts visits and measures its speed with Vercel, with no cookies | `src/page/visit-count.tsx`. Vercel's pages on [Web Analytics](https://vercel.com/docs/analytics/privacy-policy) ("without using any third-party cookies") and [Speed Insights](https://vercel.com/docs/speed-insights/privacy-policy) (no tie to "a visitor's identity or IP address") | Code and tests. Each address goes out with no query. Vercel makes a hash of the request that changes each day, and sees the place (down to the city), the browser and the kind of device. It also gets the address of the page that the visitor came from, usually only the name of that site. So the page never says "anonymous" |
| Daily, or when you ask, he checks GitHub for a newer version. GitHub sees the internet address. The visitor can switch it off | Skill: `references/update.md`, the command `update` | Code and tests. He asks only when he is used: once a day, a second time when GitHub gave no answer, and each time the visitor asks |
| After a yes, the computer updates the copy by itself, also with the app closed. A sign-in window can open about once a day. It can be switched off at any time | Skill: `references/background.md`, the command `background` | Code and tests. **Tried:** one day on a Linux server with version 1.0.0, 30 December 2026, with no error. **Not tried:** the window on a real desktop, a whole day on Windows or a Mac, and a whole day with a newer version |
| Plans and drafts need the app open and the computer awake | The Claude documentation, see "Platform truth" | Text |
| Made for AI agents that can start programs on the computer, like Claude, Hermes or Kimi Code. Tried with all three | The skill asks an agent for skills, files, commands and internet on the visitor's own computer. The documentation of [Hermes Agent](https://hermes-agent.nousresearch.com/docs/user-guide/features/skills) and [Kimi Code](https://www.kimi.com/code/docs/en/kimi-code-cli/customization/skills.html): both read folders with a `SKILL.md` | **Tried:** Claude, Hermes Agent and Kimi Code. Kimi Code on Windows and Hermes Agent on Linux: one person, a first short use, 29 December 2026, with no problem. That is no full test, so the page never says "tested" or "runs in" for them |
| `/plugins`: a plugin is a short text with a rule for the daily plan. One sentence, the whole text, one yes. Nothing is on before the yes | Skill 1.1.0: the folder `catalog/`, `references/plugins.md`, the command `plugins` | Public since 2026-12-30. The ten texts of the page are the ten of the public program. "It is a rule, not a lock" stands on the page, because an agent can misread a text |
| `/plugins`: each one is only a rule and starts no program. Take other plugins only from people you trust: some can start a program | Skill: the check of `catalog/` takes only the kind `rule`. A plugin of another person can have a program | Code for the list, text for the warning |
| `/plugins`: what a plugin reads and may change, the sentence and the whole text | `data/plugins.json`, a copy of `catalog/index.json` of the newest public release. Nobody edits it by hand | The examples "before" and "after" are invented, and the page says so once |
| `/plugins`: "Ask Marcel, add the plugin ..." and "Ask Marcel, switch off week-ahead" | Skill 1.1.0: `references/catalog.md`, `docs/plugins.md`. The name "Ask Marcel" comes first, because some agents have plugins of their own | Public since 2026-12-30 |
| `/plugins`: a form for an idea | `ask-marcel`: `.github/ISSUE_TEMPLATE/plugin-idea.yml` | The form is on the main branch there since 1.1.0. The button shows only with the status `ready` |
| `/plugins`: he can write a plugin for you | Skill 1.1.0: "Marcel offers to build a plugin" | Public since 2026-12-30 |
| Cowork, web chats and cloud agents do not work | They work apart from the visitor's computer, so the sign-in program cannot open its window there | Text, not tried |
| The AI agent sends what a task needs to the company behind its AI model. That is not always the maker of the agent | Skill: `INSTRUCTIONS.md`, the agent reads the mail | Text |
| One daily plan, the important things on top | Skill 1.2.0: a plan of more than 700 words starts with one page for today: now, decide, meetings, notes to self, team. `references/plan-commands.md`, "The first page" | Code and tests for the page. Public since 2026-12-30 |
| Replies wait in the Outlook drafts, in the visitor's style | Skill: `references/drafts.md` | Text. Quality not measured |
| A first draft of slides | Skill: `agents/document-builder.md` | Text. Without a deck tool in the agent the result is an outline. Quality not measured |
| Documents show a missing fact as a gap | Skill: `references/drafts.md` | Text |
| In the app window, he does four pieces of work: mail, a meeting, slides and one page from two files | Command line: the mail, calendar and file commands. Skill: `references/one-question.md`, `references/drafts.md`, `agents/document-builder.md` | Code and text, shortened. A question gives an answer and, on request, one draft: mail and meetings. Slides and a page come only in a run, so those two talks start with "Ask Marcel, make my plan". The names, the dates and the numbers are invented, and a note below the window says so. The reply only asks: it agrees to nothing, because the decision is the visitor's. Each talk ends with something that the visitor sends or checks |
| In the install film, the agent opens the zip, checks the files and copies them to a folder | Skill: `INSTALL.md`, case A: step 4 opens the zip, step 5 checks the files, step 7 copies them | Text, shortened. The note below the film names what is left out: the question where to install, and the sign-in, which Microsoft asks again after about a day. The film ends with the sentence that starts the first run in a new session |
| The plan plans the preparation of a meeting (the picture of the day shows it). The full notes come when the visitor asks | Skill: `references/plan-commands.md`, `references/one-question.md` | Text |
| He reads and prepares private events like all others, and the title of a calendar block for one is never the subject | Decision of the owner, 22 December 2026. Skill: `references/plan.md`, `agents/drafter.md`; its plan program: `plan-view.ts` | On the main branch of the skill since 22 December 2026. Code and tests for the plan. The title of the block is a written rule for the agent: no code holds it |
| The four install steps, with the sentence "Install this skill." | Skill: `INSTALL.md`, case A | **Not tried:** a zip dropped into the Code tab of the Claude desktop app |
| The three systems: Windows, a Mac with an Apple chip, Linux | The three builds, and the Claude desktop app for Linux | On a Mac, the system blocks the program until the visitor allows it (skill: `INSTALL.md`). The guide of the release says it, not the page |

A row that says "not tried" still needs one real try.

## Never on the page

- "Your data never leaves your computer", in any wording. The AI agent sends the parts that it reads to the company behind its AI model.
- The name of an earlier product, or a version number.
- A download link to a file that is not on a release.
- User counts, stars, testimonials, names of customers, press, benchmarks, certificates, or a comparison with a named competitor. None exists.
- A length for the install, before someone measures it.
- A word on the signature of the files (decision of the owner, 29 December 2026). Equally, nothing may say or suggest that a file is signed, checked by Microsoft or Apple, or free of warnings. The page of the release and the guide in the zip say it openly, and the page links to them.
- Real content from an account, in a text or in a picture.

## Platform truth

- The files are those of the newest full release on GitHub. The first one is 1.0.0. A test version is a pre-release and never comes on the page.
- There are three builds: Windows x64, Mac with an Apple chip, Linux x64. There is none for an Intel Mac.
- Their files must be named `ask-marcel-win-x64.zip`, `ask-marcel-macos-arm64.zip` and `ask-marcel-linux-x64.zip`, with no version, because each release has the same file names. The address of the release is in one place, `links.releaseFiles` in `data/copy/en.json`.
- No file has a signature today. Only the Windows programs are planned with one. The Mac build has had no test on a real Mac.
- Marcel is for any AI agent that reads skills and can start programs on the visitor's computer. Tried: Claude, and since 2026-12-29 Kimi Code on Windows and Hermes Agent on Linux (one person, a first short use, no problem). For another agent, first try it, then name it as tried.
- The page names the clicks of one agent, the Claude desktop app: Code tab, Local. That tab needs a paid plan, and a planned run starts only while the app is open and the computer is awake. Checked in the Claude documentation on 2026-12-22.

## Brand Commitments

- Name: **Ask Marcel**. The agent is **Marcel**, "he", always.
- Author and copyright holder: the Ask Marcel contributors. MIT licensed.
- Existing assets: `public/logo-mark.svg`, `public/og-image.png`.
- Voice: short and warm, plain and candid. It is a marketing page and not a manual: 10 phone screens (390 by 844) at most, 11 for a visitor who asks for less motion, and 700 words with the closed answers, without the words in the drawn pictures. A detail goes to the guide of the skill, not to the page.
- The names that the product had before are never used, also not in a link. `src/lib/copy/check-copy.ts` refuses them.
- English only, two pages: the first page and `/plugins`. The name of the second one is one word in `data/copy/en.json`, `navBar.links.plugins`.

## Pictures

**Marcel is the only character.** He has one round head, the raised drop of the logo and a moustache. The owner chose him on 27 December 2026. He has six colours, one of his own and one for each kind of work, and five moods: awake, reading, writing, waiting for an answer, and done. All of this is one component, `src/components/atoms/marcel`. Do not add a second character.

All other pictures are drawn screens, and all are invented:

- The app window under the headline. It stands for any AI agent, because Marcel has no app of his own, so its title names no product. The visitor can choose one of four kinds of work.
- The install film: drop the zip, say one sentence, done. A note says that it is shortened. It stands with the files and the steps in one section, right after the app window: beside the buttons on a computer, directly below them on a phone. The end of the page has one button that goes up to this section.
- One piece of a screen on each card: four cards for the work, two for the limits. The visitor can answer the decision in the first card.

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
