# Internal tool patterns

The look I use for every internal web tool I build: dashboards, trackers, calculators, and hubs. It sits on top of the tokens and voice in the main README. It was settled on 3 December 2026, after redesigning three tools, and every new tool starts from it.

Not for: the website (built in Framer), the CV, cover letter, services document, invoices, and quotes. Those keep the main README rules.

## The page, top to bottom

- **Sticky bar:** the Estabeed mark, the page name in small capitals, and two or three pill links to sections. 64px tall, 56px on a phone.
- **Header:** an overline, one h1 in `display` (Inter Tight Medium, `clamp(32px, 4.4vw, 48px)`), one short lede, then a status pill.
- **Headline tiles:** four to six numbers that answer the page's main question. Icon, label, value, one line of context.
- **Collapsible cards:** every block below the tiles is a card that opens and closes.
- **Footer:** the small print as bullets, with the record path of the file.

## Measures

| Measure | Desktop | Phone (under 760px) |
| --- | --- | --- |
| Radius, cards and tiles | 20px (`--r`) | 20px |
| Gap between cards and tiles | 24px (`--gap`) | 12px between tiles, 16px between cards |
| Gap between major blocks | 40px | 28px |
| Card padding | 28px | 0, the header and body carry their own |
| Card header padding | 22px 24px 22px 28px | 16px 14px 16px 18px |
| Card body padding | 2px 28px 28px | 2px 16px 18px |
| Tile padding | 24px | 16px |
| Page padding | 48px top, 88px bottom | 28px top, 64px bottom |
| Container | 1040px wide | full width, 16px side margin plus safe area |

Grid children need `minmax(0, 1fr)` columns, or one long chip row stretches the whole page past the screen.

## Colours in artifacts

Internal tools use a slightly deeper ground than the website. Dark is the first look, light is supported, and the page follows the system setting.

| Role | Light | Dark |
| --- | --- | --- |
| Page ground | `grey-100` | `grey-1000` |
| Card | `white` | `grey-950` |
| Sunk and inputs | `grey-50` | `grey-900` |
| Divider | `grey-200` | `grey-850` |
| Hairline ring (`--ring`) | `rgba(24,24,27,.08)` | `rgba(255,255,255,.08)` |
| Text | `grey-950`, body `grey-700` | `white`, body `grey-300` |

Tone colours for icons, dots and bars. Always pair a tone with a word.

| Tone | Hex | Means |
| --- | --- | --- |
| `green` | `#5ac47d` | Live, money out, availability |
| `blue` | `#5e7fa3` | Information, planned, waiting |
| `teal` | `#5c9b8b` | Done, money in, cash you can use |
| `amber` | `#c9a24b` | In progress, tax, a warning ahead |
| `coral` | `#c57b6b` | Now, overdue, over budget |
| `violet` | `#897aa6` | Runway, time, parked |
| `pink` | `#c98bb0` | Renewals and reminders |

## Starter tokens

Copy this block into the `<style>` of a new tool. The greys are the design system's own; the names are short because each tool is a single file. `--tint` sets how strongly a tone colours a select or pill.

```css
:root{
  --grey-1000:#0a0a0d;--grey-975:#101013;--grey-950:#18181b;--grey-900:#1f1f23;--grey-850:#26262b;--grey-700:#3f3f46;--grey-500:#818190;--grey-300:#cacad4;--grey-200:#e4e4e9;--grey-100:#f4f4f5;--grey-50:#fafafa;--white:#ffffff;
  --c-green:#5ac47d;--c-blue:#5e7fa3;--c-teal:#5c9b8b;--c-amber:#c9a24b;--c-coral:#c57b6b;--c-violet:#897aa6;--c-pink:#c98bb0;
  --display:'Inter Tight',system-ui,sans-serif;--body:'Hanken Grotesk',system-ui,sans-serif;--ui:'Inter',system-ui,sans-serif;
  --r:20px;--gap:24px;--tint:16%;
  --bg:var(--grey-100);--surface:var(--white);--sunk:var(--grey-50);--ink:var(--grey-950);--muted:var(--grey-700);
  --line:var(--grey-200);--line2:var(--grey-300);--ring:rgba(24,24,27,.08);--hover:var(--grey-200);
  --shadow:0 1px 2px rgba(24,24,27,.05),0 14px 32px -16px rgba(24,24,27,.2);
  --accent:var(--grey-950);--on-accent:var(--white);
}
@media (prefers-color-scheme:dark){:root:not([data-theme="light"]){
  --bg:var(--grey-1000);--surface:var(--grey-950);--sunk:var(--grey-900);--ink:var(--white);--muted:var(--grey-300);
  --line:var(--grey-850);--line2:var(--grey-700);--ring:rgba(255,255,255,.08);--hover:var(--grey-850);
  --shadow:0 16px 40px -18px rgba(0,0,0,.9);--tint:22%;--accent:var(--white);--on-accent:var(--grey-975);color-scheme:dark}}
```

## Headline tile

```html
<div class="kpi t-amber">
  <span class="kic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">...</svg></span>
  <span class="label">In progress</span>
  <span class="v">3</span>
  <span class="s">Under way today</span>
</div>
```

```css
.kpi{--tn:var(--c-blue);background:var(--surface);border-radius:var(--r);box-shadow:var(--shadow),0 0 0 1px var(--ring);padding:24px;display:grid;gap:6px;align-content:start;min-width:0}
.t-green{--tn:var(--c-green)}.t-blue{--tn:var(--c-blue)}.t-teal{--tn:var(--c-teal)}.t-amber{--tn:var(--c-amber)}.t-coral{--tn:var(--c-coral)}.t-violet{--tn:var(--c-violet)}.t-pink{--tn:var(--c-pink)}
.kic{width:40px;height:40px;border-radius:12px;display:grid;place-items:center;background:color-mix(in srgb,var(--tn) 20%,transparent);color:var(--tn);margin-bottom:10px}
.kic svg{width:20px;height:20px}
.kpi .label{font:500 12px var(--ui);letter-spacing:.06em;text-transform:uppercase;color:var(--muted)}
.kpi .v{font:500 34px/1.05 var(--display);letter-spacing:-.02em;font-variant-numeric:tabular-nums}
```

- Icons are Lucide outline, 1.75px stroke, 20px, in the tile's tone.
- A meter, when the tile needs one: 10px high, full pill, filled with `var(--tn)`.
- On a phone the tiles sit two across, with a 34px icon square and a 26px value.

## Collapsible card

A card is a section with an h2 that holds one button. The button carries the title, an optional count pill and a round chevron.

```html
<section class="card cd">
  <h2 class="cdhead"><button class="cdh" aria-expanded="true" aria-controls="cb-1" data-tg="key">
    <span class="cdt"><b>Title</b></span><span class="count">1 of 3 done</span><span class="chev">...</span></button></h2>
  <div class="cdb" id="cb-1">...</div>
</section>
```

- The title is 22px `display`, 19px on a phone. The chevron is a 36px circle that turns 180 degrees when open.
- Closed means `hidden` on the body. Never remove the body from the page.
- Open or closed is remembered per card in `localStorage`, under a key of the form `<app>-cd<n>`. Raise the number when a card is renamed, so old choices do not carry over.
- After opening or closing, call `lenis.resize()` when smooth scrolling is on.
- Open by default: the card the page exists for. Closed by default: how-to-use notes, history, small print.

## Notes as bullets

Any paragraph of two or more sentences becomes a short list, one sentence a bullet. Split on a full stop followed by a capital letter, a digit or a pound sign, and drop the final full stop.

```css
.bl ul{list-style:none;margin:0;padding:0;display:grid}
.bl li{position:relative;padding:11px 0 11px 20px;border-top:1px solid var(--ring);font-size:13.5px;line-height:1.5;color:var(--muted);max-width:76ch}
.bl li:first-child{padding-top:0;border-top:0}
.bl li::before{content:"";position:absolute;left:2px;top:19px;width:6px;height:6px;border-radius:50%;background:var(--c-blue)}
.bl li:first-child::before{top:8px}
```

- Rows that carry their own notes (tasks, dates) use the same bullets under the row title.
- More than two bullets in a row: show the first two and a "Show N more" button under them, with `aria-expanded`.
- Bold a short label only when it ends in a colon and is under 34 characters.

## Status pill

A small pill under the lede: a 7px dot and a plain sentence ("Live, 66 tasks, 15 core"). Green dot when the data is live, coral when it failed to load, grey while loading. Errors also appear in a note above the cards, with a way to recover.

## Lists inside cards

- Rows separate with a 1px `--ring` line, never a boxed row.
- Controls on a row (priority, status) are rounded selects of 30px height with the tone as a tint and border.
- The first row has no top padding, so it lines up with the card title.

## Phone

Check every build at 375 and 390 pixels wide, and confirm the page does not scroll sideways (`scrollWidth` equals `innerWidth`). Chip rows scroll sideways inside their own box. Tap targets are at least 30px, and checkboxes 18px with a clear row around them.

## Build checklist

1. Tokens first: the grey scale, the seven tones, `--r` and `--gap`.
2. Tiles, then cards, then bullets. No new component styles.
3. One h1, h2 per card, buttons with `aria-expanded` and `aria-controls`, visible focus ring (2px outline).
4. Respect `prefers-reduced-motion`.
5. Test in a local harness with sample data, desktop and phone, before publishing.
6. Save the file under a versioned name and publish it.
