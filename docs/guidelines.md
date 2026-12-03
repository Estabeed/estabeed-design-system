# Guidelines

The rules for choosing a token, and the reason behind each one. Every rule here follows from a number the [contrast check](../scripts/check-contrast.mjs) calculates, or from a decision recorded in the [README](../README.md). Where a rule has a measured reason, the reason is in the table.

## Colour

| Do | Do not | Why |
|---|---|---|
| Use semantic tokens in a page (`--text-body`, `--bg-secondary`, `--border-subtle`). | Use a primitive (`--grey-700`) in a page. | A semantic token changes with the theme. A primitive does not, so the page breaks in one of the two themes. |
| Use `text-body` for small text on light grounds. | Use `text-secondary` for text under 18px on light. | `grey-500` on white is 3.83:1, which passes only for large text. `text-body` is 10.44:1. |
| Use `grey-300` for body text on dark cards. | Use `grey-500` there. | `grey-500` on `grey-900` is 4.28:1. `grey-300` is 10.10:1. |
| Show status as a dot, bar, border, or tint, with a word beside it. | Show status by colour alone, or set an accent colour as small text. | Blue is the strongest accent on white at 4.17:1, so no accent reaches 4.5:1 as small text. Some readers do not see the colour. |
| Keep the accents to internal tools and diagrams. | Spread the accents over the public website. | The website is monochrome. The one exception is green, for the availability indicator and success states. |
| Use `text-tertiary` for placeholders and disabled states only. | Use it for anything a reader must read. | It is 1.63:1 on white. It fails by design, because those two uses are exempt. |

## Type

| Do | Do not | Why |
|---|---|---|
| Use Inter Tight Medium for display and headings, Hanken Grotesk for body, Inter for links and fine print. | Add a fourth family, or fall back to an older body face. | The three roles are the system. A fourth face splits it. |
| Take hierarchy from size and weight. | Add letter spacing. | There is none anywhere in the system, so type reads the same on every page. |
| Use the named type classes (`.h2`, `.body`, `.link`). | Invent a size next to them. | The classes carry the size, line height, and weight together. |
| Write numbers one to nine in words, and 10 upwards in digits. | Mix the two. | It is the house rule for copy. |

## Space and shape

| Do | Do not | Why |
|---|---|---|
| Use the spacing tokens, which sit on a 4px grid. | Use a value that is off the grid. | Gaps that share a unit line up without anyone measuring them. |
| Use `radius-sm` for buttons and inputs, `radius-md` for cards and fields, `radius-full` for pills. | Pick a radius by eye for each new element. | Each radius has a job, so controls of one kind match wherever they appear. |
| Let hairlines do the structural work, and use shadows sparingly. | Stack heavy shadows to separate things. | The look is editorial and calm. |
| Set grid children to `minmax(0, 1fr)`. | Leave them as `1fr`. | One long unbroken row stretches the whole page past the screen. |

## Components

| Do | Do not | Why |
|---|---|---|
| Keep a visible label on every input. | Let a placeholder carry the instruction. | Placeholders use `text-tertiary`, which fails contrast on light by design. |
| Use `border-strong` for the edge of a control. | Use `border-default` or `border-subtle`. | A control's edge needs 3:1 against the page. `border-default` is 1.63:1 on white. `border-strong` is 10.44:1. |
| Start an error message with the word "Error", and show the problem beside the field. | Show an invalid field by a coloured border alone. | The word and the dot are the second and third cue. |
| Pair a tile's tone with a word in its label or note. | Let the colour of the icon carry the meaning. | No accent reaches 4.5:1 as small text. |
| Use a native `<button>`, `<a>`, `<input>`, or `<details>`. | Rebuild them from `<div>` elements. | The keyboard and screen reader behaviour comes free, and the components assume it. |
| Keep the focus ring. | Remove the outline, or hide it with `outline: none`. | It is the only way a keyboard reader sees where they are. It is 2px in `text-primary`, 17.72:1 on white. |

## Motion

The system has no motion tokens yet. Where a component moves, it uses 150ms for colour changes and 200ms for the accordion chevron. Switch every transition off under `prefers-reduced-motion: reduce`, as the components do.

## Voice

Plain, calm, and precise. British English, no em dashes, no contractions, and no hype. Write status in words a stranger would understand: "Live, 66 tasks" is better than "OK".

## When a rule gets in the way

Check the pair first. Run `npm run contrast`: the table shows every pair and its ratio in both themes. If a rule feels wrong, the number is the argument. If the number does not settle it, change the rule in the README and in this page together, so the two never disagree.
