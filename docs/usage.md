# Using the design system

How to put the tokens and components on a page, switch themes, read the values from code, and keep your own changes honest. For the rules about which token to choose, see [guidelines.md](guidelines.md).

## Get the files

There is nothing to install. Take the files in one of two ways:

- **Copy them.** Copy `tokens/estabeed-tokens.css`, and `components/estabeed-components.css` if you want the components, into your project. This is the safest way, because nothing changes under you. Copy from a [release](https://github.com/Estabeed/estabeed-design-system/releases) to pin a version.
- **Link them.** GitHub Pages serves the repository, so `https://estabeed.github.io/estabeed-design-system/tokens/estabeed-tokens.css` works as a stylesheet link. It always serves the latest `main`, so use it for experiments, not for something you ship.

```html
<link rel="stylesheet" href="tokens/estabeed-tokens.css">
<link rel="stylesheet" href="components/estabeed-components.css"> <!-- optional -->
```

Load the tokens first. The components read from them.

**Fonts.** The tokens file starts with an `@import` that loads Inter Tight, Hanken Grotesk, and Inter from Google Fonts. If you host the fonts yourself, or do not want a request to Google, delete that line and load the fonts your own way. The three family names are the only part the tokens depend on.

## Themes

Light is the default. A page with no `data-theme` follows the reader's system setting. Set `data-theme="light"` or `data-theme="dark"` on `<html>` to override it.

To let a reader choose, and to remember the choice, set the attribute before the page paints:

```html
<script>
  (function () {
    var saved = null;
    try { saved = localStorage.getItem("theme"); } catch (e) {}
    var dark = matchMedia("(prefers-color-scheme: dark)").matches;
    document.documentElement.dataset.theme = saved || (dark ? "dark" : "light");
  })();
</script>
```

Put it in `<head>`, after the stylesheet link. To switch, set `document.documentElement.dataset.theme` and save the value. The [demo](https://estabeed.github.io/estabeed-design-system/demo/) does exactly this.

## A first page

```html
<!doctype html>
<html lang="en-GB">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Example</title>
  <link rel="stylesheet" href="tokens/estabeed-tokens.css">
  <link rel="stylesheet" href="components/estabeed-components.css">
  <style>
    body { margin: 0; background: var(--bg-primary); color: var(--text-body); font-family: var(--font-body); }
    main { max-width: var(--container-md); margin: 0 auto; padding: var(--spacing-xl) var(--spacing-md); display: grid; gap: var(--spacing-lg); }
  </style>
</head>
<body>
  <main>
    <h1 class="display" style="color: var(--text-primary); margin: 0">Every project starts with the people it is for.</h1>
    <div class="eb-card">
      <h3>A card</h3>
      <p>Built from semantic tokens, so it follows the theme.</p>
    </div>
    <button type="button" class="eb-btn eb-btn--primary">Get in touch</button>
  </main>
</body>
</html>
```

## Read the values from code

`tokens/estabeed-tokens.json` holds the same values as the CSS, with every alias resolved to a value and kept as a `ref`. Fetch it over HTTP, not from a `file://` address.

```js
const t = await fetch("tokens/estabeed-tokens.json").then((r) => r.json());

t.color.primitive["grey-950"].value;          // "#18181b"
t.color.theme.dark["text-primary"].value;     // "#ffffff"
t.color.theme.dark["text-primary"].ref;       // "white", the primitive it points at
t.type["h2"].fontSize;                        // "24px"
t.spacing["spacing-md"].value;                // "16px"
t.radius["radius-sm"].value;                  // "4px"
```

The JSON is generated from the CSS, never edited by hand. Run `npm run tokens` after you change the CSS.

## Change a token

1. Change the value in the Figma Brand Master first, if the change is a decision about the brand. The CSS is the code-side record of those values.
2. Edit `tokens/estabeed-tokens.css`. Change a primitive (`--grey-700`) or repoint a semantic token (`--text-body`), but keep the names. Both the light and the dark block need the edit if the token has a dark value.
3. Run `npm run check`. It rebuilds the JSON and checks every contrast pair. If a pair falls below its minimum, the check says which one and in which theme.
4. Commit the CSS and the JSON together. The same check runs on GitHub, and it fails if the JSON is out of date.

Figma variable names use a slash where the CSS uses a hyphen: `text/primary` is `--text-primary`. [components.md](components.md) maps each component property to its variable.

## Versions

The system is versioned from 1.0.0, and the [changelog](../CHANGELOG.md) is dated as well. These rules were confirmed on 3 December 2026.

- **Major:** a token, class, or component is renamed or removed, so a page that uses it would break.
- **Minor:** something is added: a token, a component, a variant.
- **Patch:** a value changes without changing its role, a fix, or a documentation edit.

A change to a colour that moves a contrast pair across its minimum is a major change, whatever the size of the edit, because a page that was readable may no longer be.

## Where this stops

- It is tokens, type classes, and five components in plain CSS. There is no select, checkbox, modal, or table.
- Motion tokens do not exist yet. The components use 150ms for colour changes and 200ms for the accordion chevron, and switch both off for readers who ask for reduced motion.
- It has been used on my own tools, not by a team. If you hit a gap, [open an issue](https://github.com/Estabeed/estabeed-design-system/issues).
