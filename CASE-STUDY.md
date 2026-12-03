# Case study: one design system for the website and the tools around it

**November 2026 · David Esteban, Estabeed Design**

## The problem

My website was built in Framer from a Figma Brand Master library. Everything around it was not. The trackers, dashboards, and reports I use to run the studio were built quickly, each with its own greys, its own type, and its own idea of a card. They worked, but they did not look like the same studio, and every new tool started from nothing.

## What I built

A design system that lives as code, taken directly from the Figma Brand Master:

- **Tokens:** a twelve-step cool grey scale, seven muted accents, semantic colour roles, and spacing, radius, stroke, shadow, grid, and type tokens, written as CSS custom properties.
- **Two themes:** light is the Brand Master's own set. Dark is built from the choices already live on the website, so the tools and the site feel like one place.
- **A brand book in plain words:** where the system applies and where it does not, the voice rules, and the contrast rules a builder needs at the moment of choosing a colour.
- **The logo:** the lotus mark as two ready tiles, one for each theme.

## Decisions worth explaining

- **One body face.** I moved all body text to Hanken Grotesk in July 2026. The system records that as a rule, so no tool falls back to an older face.
- **Status is never colour alone.** Every status pairs a colour with a word, for readers who do not see the colour.
- **Rules written where the decision happens.** The brand book does not say "check contrast". It says which grey fails on which ground and what to use instead.

## Testing it

I rebuilt three of my own tools on the system as a pilot: a work pipeline, a design resources library, and an index of my web tools. The pilot found three contrast gaps in the light theme:

| Pairing | Contrast | Rule now |
|---|---|---|
| `grey-500` text on white | 3.83:1 | Only at 18px and up; small text uses `grey-700` (10.4:1) |
| `grey-500` text on dark cards (`grey-900`) | 4.28:1 | Card body text uses `grey-300` |
| Any accent as small text on a light ground | under 4.5:1 | Status shown as a dot, bar, border, or tint, with the word in the primary text colour |

Each gap is now a rule in the brand book, not a fix in one file.

A second test was a cold build: one services page made from the brand book and tokens alone, with no other briefing. It held: the page came out in the right type, greys, and voice. It also found 12 places where the book was silent or unclear, including no single token for body text, no neutral status colour for public pages, no motion tokens, and examples that broke the book's own Oxford comma rule. The four main gaps were fixed the same day: one token for body text, dark following the reader's system setting, a neutral status colour for public pages, and the Oxford comma rule applied to the examples.

## Patterns for the tools

On 3 December 2026 I added a page of patterns drawn from redesigning three of my own tools: headline tiles with icons, cards that open and close and remember which they were, notes as short bulleted lists, 20px corners and 24px gaps. The page, [docs/artifact-patterns.md](docs/artifact-patterns.md), carries the measures, the starter tokens, and the phone rules. The system now says how a page is laid out, not only which colours and type it uses.

## Components, checks, and a first release

On 3 December 2026 the system gained five components (button, input, card, tile, accordion), built only from the semantic tokens, with each property mapped to its Figma variable. A GitHub Action now rebuilds the token JSON and runs the contrast check on every change, and it covers the pairs the components use, so a token edit that breaks readability fails before it reaches `main`. The first release, 1.0.0, came with a usage guide and a page of guidelines that gives the measured reason for each rule.

## What changed

New tools now start from the tokens, so they match the website from the first draft. Changes happen in one place: update the Brand Master, regenerate the tokens, and every page follows.
