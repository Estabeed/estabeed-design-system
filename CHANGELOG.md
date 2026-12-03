# Changelog

Dates, not version numbers: the system changes when the Brand Master changes, and each change is dated.

## 3 December 2026

Version 1.0.0. The first tagged release: the token names, the type classes, and the five component classes are now stable, and the versioning rules are in [docs/usage.md](docs/usage.md).

- Added `docs/usage.md`: how to get the files, switch themes, read the JSON, change a token, and what each kind of version means.
- Added `docs/guidelines.md`: the rules for choosing a token, each with the measured reason.
- Added `assets/social-preview.png`, with its HTML source `assets/social-preview.html`, for the link preview on GitHub.
- Added a component layer, `components/estabeed-components.css`: button, input, card, tile, and accordion, built only from the semantic tokens, each with its states, and shown live in the demo. `docs/components.md` maps every property to its token and its Figma variable.
- The contrast check now also covers the pairs the components use: button labels, input text, the outline of an input or secondary button and the focus ring at 3:1, card text, and the invalid-field outline. A failing pair fails the CI check.
- Added a GitHub Action, `.github/workflows/check.yml`: on every push to `main` and every pull request it rebuilds `tokens/estabeed-tokens.json` from the CSS and fails if the committed JSON differs, then runs the contrast check.
- `scripts/check-contrast.mjs` now has a minimum for each pair (7:1 for primary text, 4.5:1 for body text, 3:1 where the README allows large text only) and exits with code 1 if a pair falls below it. `text-tertiary` on light has no minimum, because it is for placeholders and disabled states.
- Added `npm run check`, which runs both steps locally.
- Added `tokens/estabeed-tokens.json`, generated from the CSS by `scripts/build-tokens-json.mjs`.
- Added `scripts/check-contrast.mjs`, which prints WCAG contrast ratios for the text and surface pairs.
- Added the live demo in `demo/`, rendered from the token JSON, with a light and dark switch.
- Added `docs/artifact-patterns.md`: headline tiles, collapsible cards, bulleted notes, measures, and phone rules for internal tools.
- Licensed the code, tokens, scripts, demo, and documentation under MIT. The Estabeed name and the lotus mark in `assets/` stay reserved, and the README says so.
- Corrected one figure: `grey-500` on white is 3.83:1, not 3.96:1. The rule it supports (use it only at 18px and up) is unchanged.

## 2 December 2026

Changes from a cold-build test, where one page was made from the brand book and tokens alone:

- Added a single `text-body` token for reading text in both themes.
- Dark now follows the reader's system setting, with `data-theme` as an override.
- Added a neutral status rule for public pages: only green carries meaning; every other status is a grey dot or an outline, with the word in the primary text colour.
- Applied the Oxford comma to the examples, and clarified the `overline` weight and capitals.
- Added the Google Fonts link and the Lucide script path to the brand book.

## 27 November 2026

- First release: the grey scale, seven accents, semantic roles for light and dark, spacing, radius, stroke, shadow, grid and type tokens, the brand book, and the logo tiles.
