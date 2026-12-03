# Estabeed design system

[![Check tokens](https://github.com/Estabeed/estabeed-design-system/actions/workflows/check.yml/badge.svg)](https://github.com/Estabeed/estabeed-design-system/actions/workflows/check.yml)

Design tokens, five components, patterns, and a live demo for [estabeed.design](https://estabeed.design), the studio of David Esteban, a London-based UX/UI designer. One visual language for the website and the internal tools around it: monochrome, editorial, and calm.

[![The live demo, light theme](docs/demo-screenshot.jpg)](https://estabeed.github.io/estabeed-design-system/demo/)

**[Open the live demo](https://estabeed.github.io/estabeed-design-system/demo/)**: every swatch, type style, and contrast ratio on it is rendered from the token JSON, in light and dark.

- [Case study: how and why I built it](CASE-STUDY.md)
- [Using the system](docs/usage.md): get the files, switch themes, read the JSON, change a token, versions
- [Guidelines](docs/guidelines.md): the rules for choosing a token, with the reason for each
- [Components](docs/components.md): button, input, card, tile, accordion, with a Figma variable to token map
- [Internal tool patterns](docs/artifact-patterns.md): tiles, collapsible cards, bulleted notes
- [Changelog](CHANGELOG.md)

## Quick start

```html
<html data-theme="dark"> <!-- "light" is the default; omit it to follow the system setting -->
<link rel="stylesheet" href="tokens/estabeed-tokens.css">
<link rel="stylesheet" href="components/estabeed-components.css"> <!-- optional: button, input, card, tile, accordion -->
<body style="background: var(--bg-primary); color: var(--text-body)">
  <h1 class="display-lg" style="color: var(--text-primary)">Every project starts with the people it is for.</h1>
</body>
```

```sh
npm run tokens     # regenerate tokens/estabeed-tokens.json from the CSS
npm run contrast   # print contrast ratios; exits with an error if a pair falls below its minimum
npm run check      # both of the above, as the CI does
npm run demo       # serve the repository, then open /demo/
```

No dependencies. Node 18 or later for the scripts.

## What is in the repository

```
tokens/estabeed-tokens.css    the shipped file: custom properties and type classes
tokens/estabeed-tokens.json   the same values as JSON, with each alias kept as a ref
components/                   estabeed-components.css: button, input, card, tile, accordion
scripts/                      build-tokens-json.mjs, check-contrast.mjs
.github/workflows/check.yml   the CI check, described below
demo/index.html               the live demo, rendered from the JSON
docs/usage.md                 how to use the files, themes, JSON, and versions
docs/guidelines.md            the rules for choosing a token, with the reasons
docs/components.md            states, and each property mapped to its token and Figma variable
docs/artifact-patterns.md     how the tokens come together in a tool
assets/                       the lotus mark, one tile per theme, and the social preview
```

## How it works

**Three layers.** Primitives are raw values (`--grey-950`, `--accent-green`). Semantic tokens give them a job (`--text-body`, `--bg-secondary`, `--border-subtle`) and are the only colours a page should use. Patterns, in `docs/`, say how the semantic tokens combine into tiles, cards, and lists.

**Theming.** Semantic tokens are defined for light on `:root`, and again for dark under `[data-theme="dark"]` and under `@media (prefers-color-scheme: dark)` for a page with no `data-theme`. A page follows the reader's system setting, and `data-theme="light"` or `"dark"` overrides it. Primitives never change.

**One source.** The CSS is edited and shipped. `scripts/build-tokens-json.mjs` reads it and writes the JSON, resolving every `var()` alias to a value and keeping the alias name in `ref`, so a JSON consumer can follow the same chain.

**Contrast is calculated, not asserted.** `scripts/check-contrast.mjs` applies the WCAG 2.2 formula to the pairs the rules depend on. The demo runs the same calculation in the browser.

**Checked on every change.** A GitHub Action (`.github/workflows/check.yml`) rebuilds the JSON from the CSS and fails if the committed JSON is out of date, then runs the contrast check and fails if any pair falls below the minimum this README promises for it. The ratio table appears in the run summary. A token edit that quietly breaks readability cannot reach `main` unnoticed.

| Pair | Light | Dark |
|---|---|---|
| `text-primary` on `bg-primary` | 17.72:1 pass | 19.00:1 pass |
| `text-body` on `bg-primary` | 10.44:1 pass | 11.68:1 pass |
| `text-body` on `bg-secondary` | 9.50:1 pass | 10.10:1 pass |
| `text-secondary` on `bg-primary` | 3.83:1 large text only | 11.68:1 pass |
| `text-secondary` on `bg-secondary` | 3.49:1 large text only | 10.10:1 pass |
| `text-tertiary` on `bg-primary` | 1.63:1 placeholders and disabled only | 4.95:1 pass |

So the rules follow from the numbers: on light grounds, small text uses `text-body` (`grey-700`); `text-secondary` is kept for 18px and up. On dark cards, `grey-500` falls to 4.28:1, so card text uses `grey-300`.

## Colour

A twelve-step cool grey scale from `grey-1000` to `white`, plus seven muted accents.

- The accents are for internal tools and diagrams, not the public website. Blue is the strongest on white at 4.17:1, so none reaches 4.5:1 as small text.
- Status is therefore shown as a dot, bar, border, or tint, always paired with a word.

## Typography

Three families, no letter spacing anywhere. Hierarchy comes from size and weight.

| Role | Family | Styles |
|---|---|---|
| Display and headings | Inter Tight Medium | `display-xl` to `display`, `h1` to `h6`, `caption`, `overline` |
| Body | Hanken Grotesk Regular | `body-3xl` to `body-2xs` |
| Interface | Inter Medium | `link`, `link-sm`, `caption-sm` |

## Space, shape, and depth

- **Spacing:** a 4px grid, `spacing-2xs` (2px) to `spacing-6xl` (160px), plus an auto-layout gap scale `space-0` to `space-96`.
- **Corners:** `radius-sm` (4px) for buttons and inputs, `radius-md` (8px) for cards and fields, `radius-full` for pills. The tool patterns use 20px for cards and tiles.
- **Shadows:** hairlines do the structural work. Shadows are `grey-950` at low opacity, `shadow-xs` to `shadow-2xl`.
- **Layout:** containers from 640px to 1280px on a 12, 8, and 4 column grid, with margins of 64px, 32px, and 16px.

## Voice

Plain, calm, and precise. British English, no em dashes, no contractions, no hype. Numbers one to nine in words, 10 upwards in digits.

## Scope

This is tokens, type classes, five components, and written patterns. The components are button, input, card, tile, and accordion, in plain CSS and HTML with no script and no framework. It is not a full library: there is no select, checkbox, modal, or table. The tokens come from my Figma Brand Master, and the website is built in Framer, so the CSS is the code-side record of values that live in Figma. It is used on my own tools; it has not been tested by a team.

## Licence

The code, tokens, scripts, demo, and documentation are [MIT licensed](LICENSE): use them, fork them, and adapt them. The Estabeed name, the lotus mark (the files in `assets/`), and the brand identity are mine and are not covered by that licence. Please use your own name and mark.
