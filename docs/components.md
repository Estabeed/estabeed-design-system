# Components

Five components, in one stylesheet: [`components/estabeed-components.css`](../components/estabeed-components.css). They are built only from the semantic tokens, so they follow the light and dark themes with no extra rules. Open the [live demo](https://estabeed.github.io/estabeed-design-system/demo/) to use every one of them.

```html
<link rel="stylesheet" href="tokens/estabeed-tokens.css">
<link rel="stylesheet" href="components/estabeed-components.css">
```

## What this is, and is not

- It is plain CSS and plain HTML. There is no framework, no script, and nothing to install. The accordion is a native `<details>` element, so the keyboard and screen reader behaviour comes from the browser.
- It is the code-side record of how the tokens combine into five common controls. It is not a full library: there is no select, checkbox, modal, or table.
- It has been used on my own tools, not by a team.
- Classes start with `eb-` so they do not collide with a page's own CSS.

## Figma variable to token

The tokens come from my Figma Brand Master, where each variable name uses a slash and the CSS uses a hyphen: `text/primary` is `--text-primary`, `radius/sm` is `--radius-sm`, `spacing/md` is `--spacing-md`. So the mapping is one to one, and the tables below say which variable each component property uses.

This tells you which variables to bind when you draw the component in Figma. It does not claim that these components already exist as Figma components.

Values are shown as `light | dark`.

### Button

| Property | Token | Value |
|---|---|---|
| Primary fill | `bg/emphasis` | grey/950 \| grey/100 |
| Primary label | `text/inverse` | white \| grey/950 |
| Primary hover and pressed | derived, no token | `bg/emphasis` mixed with `bg/primary` at 86% and 72% |
| Secondary outline | `border/strong` | grey/700 \| grey/500 |
| Secondary and ghost label | `text/primary` | grey/950 \| white |
| Hover fill | `bg/hover` | grey/200 \| grey/850 |
| Pressed fill | `bg/active` | grey/300 \| grey/700 |
| Disabled fill, label, outline | `bg/disabled`, `text/disabled`, `border/disabled` | |
| Corner | `radius/sm` | 4px |
| Side padding | `spacing/md` (small: `spacing/sm`) | 16px (8px) |
| Gap between icon and label | `spacing/sm` | 8px |
| Height | no token | 40px (small: 32px) |
| Label style | text style `link` (small: `link-sm`) | Inter Medium 14/20 (12/18) |
| Focus ring | `text/primary`, `stroke/thick`, offset `spacing/2xs` | 2px, 2px offset |

States: rest, hover, pressed, focus-visible, disabled. The hover and pressed fills for the primary button are the one place a value is calculated in CSS, because the token set has no second emphasis step. In Figma, set the fill to `bg/emphasis` with 86% and 72% opacity over `bg/primary`, or add two variables.

### Input

| Property | Token | Value |
|---|---|---|
| Field fill | `bg/primary` | white \| grey/975 |
| Text | `text/primary` | grey/950 \| white |
| Placeholder | `text/tertiary` | grey/300 \| grey/500 |
| Outline | `border/strong` | grey/700 \| grey/500 |
| Focus outline | `text/primary` | grey/950 \| white |
| Invalid outline and dot | `accent/coral` | #C57B6B |
| Disabled | `bg/disabled`, `text/disabled`, `border/disabled` | |
| Corner | `radius/sm` | 4px |
| Side padding | `spacing/sm` | 8px |
| Label | text style `h5` | Inter Tight Medium 14/18, `text/primary` |
| Input text | text style `body` | Hanken Grotesk 14/20 |
| Hint | text style `body-sm`, `text/body` | Hanken Grotesk 12/18 |
| Error message | `body-sm` at weight 500, `text/primary` | an `Error:` prefix and a coral dot |
| Height | no token | 40px |

States: rest, hover, focus, filled, disabled, invalid. Set `aria-invalid="true"` on the input and point `aria-describedby` at the message.

Two choices worth knowing:

- The outline uses `border/strong`, not `border/default`. `border/default` is 1.63:1 against white, and a control's edge needs 3:1 (WCAG 2.2, 1.4.11). `border/strong` is 10.44:1.
- An invalid field is never shown by colour alone. The message starts with the word "Error", and the dot is a second cue.
- Placeholders use `text/tertiary`, which fails contrast on light by design. A field must always have a visible label, and the placeholder must never carry the only copy of an instruction.

### Card

| Property | Token | Value |
|---|---|---|
| Fill | `bg/secondary` | grey/100 \| grey/900 |
| Border | `border/subtle` | grey/200 \| grey/850 |
| Title | text style `h3`, `text/primary` | Inter Tight Medium 20/24 |
| Body | text style `body`, `text/body` | Hanken Grotesk 14/20 |
| Corner | `radius/md` | 8px |
| Padding | `spacing/lg` (phone: `spacing/md`) | 24px (16px) |
| Link hover | `bg/hover`, `border/default` | |
| Link pressed | `bg/active` | |

States: rest. The link variant (`eb-card--link` on an `<a>`) adds hover, pressed and focus-visible.

The internal tool patterns use 20px corners. Set `--eb-card-radius: 20px` on the card, or on a parent, to match them.

### Tile

| Property | Token | Value |
|---|---|---|
| Fill, border, corner, padding | as the card | |
| Icon box | `radius/lg`, tone at 20% | 40px square, 12px corner (phone: 34px) |
| Icon stroke | the tone | Lucide outline, 1.75px, 20px |
| Label | text style `caption`, `text/body` | Inter Tight Medium 12/16 |
| Value | text style `h1`, `text/primary` | Inter Tight Medium 32/36 (phone: `h2`, 24/28) |
| Note | text style `body-sm`, `text/body` | Hanken Grotesk 12/18 |

Tones, set with a class: `eb-tone-green`, `-blue`, `-teal`, `-amber`, `-coral`, `-violet`, `-pink`, each from `accent/<name>`. A tone colours the icon only. Pair every tone with a word in the label or the note, because no accent reaches 4.5:1 as small text.

### Accordion

| Property | Token | Value |
|---|---|---|
| Dividers | `border/subtle` | grey/200 \| grey/850 |
| Title | text style `h4`, `text/primary` | Inter Tight Medium 16/20 |
| Body | text style `body`, `text/body` | Hanken Grotesk 14/20 |
| Chevron | `icon/primary`, `stroke/medium` | grey/950 \| white |
| Hover fill | `bg/hover` | grey/200 \| grey/850 |
| Corner | `radius/sm` | 4px |
| Row height | no token | 48px minimum |

States: closed, open, hover, focus-visible. Give the items a shared `name` attribute to allow one open at a time.

## Contrast

`npm run contrast` checks the pairs these components use, and the check fails if any falls below its minimum: text at 4.5:1, and the outline and focus ring at 3:1. The same check runs on every change, so a token edit cannot quietly break a component.

Not covered by the check: the primary button hover and pressed fills, which are calculated from two tokens, and the disabled states, which are exempt from contrast by design.

## Using one in a new page

1. Link the tokens, then the components.
2. Set `data-theme="light"` or `"dark"` on `<html>`, or leave it off to follow the system setting.
3. Copy the markup from the demo. Every class and state is on that page.
4. Keep the label on every field, and keep a tone paired with a word.
