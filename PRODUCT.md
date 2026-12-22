# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

The primary visitor is a **knowledge worker who lives in Microsoft 365 all day**: mail in Outlook, files in OneDrive and SharePoint, meetings in the calendar, tasks in To Do and Planner. They are not a developer. They will not clone a repository, run a package manager, or read source to decide whether to trust something. They arrive on a desktop or a phone, give the page a few seconds, and need to understand what this is and why it is worth their time before anything else is asked of them.

They are also, specifically, someone who has to decide whether to point an AI at their **work** account. That decision is made under a different kind of risk than a personal one: a wrong send goes to colleagues, clients, or a manager.

Secondary, and explicitly not the design target: developers and open-source peers who will read the repository. They are served by the GitHub link, not by the page's structure.

## Product Purpose

Ask Marcel Studio is a desktop AI studio with a single agent, Marcel, who can read the visitor's whole Microsoft 365 account and draft on their behalf, but cannot send.

The site exists to make a knowledge worker understand, immediately, what the product is and what it is worth, and then download it. Success is a download by someone who understood what they were downloading and felt safe doing it. The page is the product's only sales surface; there is no trial, no signup, no sales motion behind it.

## Positioning

The mechanism a neighboring product cannot truthfully copy: **the only write operation available to the agent is an unsent draft.** Not a policy, not a confirmation dialog, not a setting that can be toggled off. Irreversible commands are blocked at the shell, and the agent has no path to start a sign-in flow. The product's claim is not "it is careful", it is "it is unable".

Everything else follows from that: read-mostly access across the whole account, an editable skill folder, and the visitor's own model keys.

## Operating Context

- The visitor's Microsoft 365 account: Outlook mail, calendar, OneDrive and SharePoint files, the people directory, To Do, Planner, OneNote, Teams. Read access spans all of it; roughly 190 Microsoft Graph commands, read-mostly by design.
- Drafts are created in the visitor's real Outlook drafts folder and sent by the visitor, from Outlook or from the app, by pressing send themselves.
- Models are the visitor's own: Anthropic, plus any OpenAI-compatible endpoint including Gemini. The visitor supplies and pays for their own key.
- A "skill" is a folder of instructions the visitor can open and edit, invoked by typing `/` in the composer. Edits apply from the next message.
- The app has three surfaces and no more: models, skills, and one agent-only conversation.
- Memory is opt-in per item: the agent asks before saving anything, and everything saved is editable.

## Capabilities and Constraints

- **Available today as a direct download for macOS and for Windows.** Asserted by the product owner on 2026-07-27 as shipping the same day; the site is written in the present tense on that basis. The repository at the time of writing still described source-only installation, so the FAQ and CTA copy were updated to match the owner's statement rather than the old repository text. Download URLs are owner-supplied and are placeholders in the codebase until filled in.
- Free and MIT licensed, end to end. The visitor pays only their own model provider for tokens used.
- Sign-in to Microsoft 365 can only be started by the visitor, from Settings. The agent has no path to trigger OAuth.
- API keys are encrypted by the operating system's secure storage and are never handed to the model subprocess. On macOS this is `safeStorage`; treat the mechanism name as platform-specific and do not assert it for Windows.
- Irreversible commands are blocked outright at the shell, so there are no approval dialogs and nothing destructive to approve.
- Node and Python runtimes are bundled; the visitor installs nothing else.
- **Apple Silicon** was a stated requirement of the source-only build. Whether the shipped macOS download carries the same requirement, and what the Windows requirements are, is **undecided and must not be invented.** Do not state minimum system requirements until the owner supplies them.
- Version 0.1.0 at the time of writing. The product is early, and the copy has historically been candid about that; candour is an asset here, not a liability.

## Brand Commitments

- Name: **Ask Marcel Studio**. The agent is **Marcel**, referred to as a person ("he"), consistently.
- Author and copyright holder: the Ask Marcel contributors. MIT licensed.
- Existing assets: `public/logo-mark.svg`, `public/og-image.png`.
- **Voice: limits before benefits.** The existing copy states what Marcel cannot do before what he can, and answers hard questions with the honest word first. This is the strongest thing the product has written and is binding on all future copy.
- English only, one page.

## Evidence on Hand

- **Real screenshots of the running application are available and the owner will supply them.** This is the site's strongest untapped evidence and should be the spine of the design.
- **Screenshots contain confidential internal content.** Every visible string in a supplied screenshot, including conversation text, sidebar entries, account names, and the model shown in the picker, is specific to the owner's employer and must never appear on the site. Use the application's structure and chrome; replace all content with neutral demonstration copy written for the marketing catalog.
- The existing JSX mockups (`organisms/app-window-mockup`, `organisms/settings-mockup`) are authored, accurate in spirit, and currently `aria-hidden`. They are a fallback, not evidence.
- **Absent, and must not be fabricated:** user counts, download counts, GitHub stars, testimonials, customer names, logos of employers, case studies, press coverage, benchmarks, uptime or accuracy figures, security certifications or audits, and any comparison claim against a named competitor. The repository's SEO keywords mention a competitor by name; that is not a licence to make a comparison claim on the page.
- No pricing exists to state beyond "free, MIT licensed, bring your own model key".

## Product Principles

1. **Inability beats assurance.** Wherever the page reassures, it should show a thing the product cannot do, not promise restraint. The proof is architectural.
2. **The visitor is not technical.** Anything that requires a terminal, a repository, or a package manager to understand is a failure of the page, not of the visitor.
3. **Answer the objection before making the ask.** The blocking question is "am I about to hand an AI my work mailbox?" It is answered before the download is requested, not after.
4. **Show the real thing.** A desktop app is evidence of itself. Real interface over illustration, always, subject to the confidentiality constraint above.
5. **Candour is the brand.** When something is early, unfinished, or undecided, say so plainly. Never close a gap with a claim.

## Accessibility & Inclusion

No product-specific standard has been established by the owner. The repository targets zero lint warnings with `eslint-plugin-jsx-a11y` enabled, and the surface is a public marketing page with a general audience, so **WCAG 2.2 AA is the working floor**: 4.5:1 contrast for normal text, 44x44 minimum touch targets, full keyboard operability with a visible focus indicator, and honoured `prefers-reduced-motion`. The most recent critique measured fourteen text pairs below AA and nineteen of twenty-three controls below the touch-target minimum, so this is a correction, not a maintenance requirement.
