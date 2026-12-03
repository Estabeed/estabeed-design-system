// Prints WCAG contrast ratios for the text and surface pairs the README rules depend on,
// and exits with code 1 if any pair falls below the minimum the README promises for it.
// Reads tokens/estabeed-tokens.json (run build-tokens-json.mjs first). Run: node scripts/check-contrast.mjs
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const t = JSON.parse(readFileSync(join(root, "tokens/estabeed-tokens.json"), "utf8"));

const lum = (hex) => {
  const c = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
    .map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
};
const ratio = (a, b) => {
  const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p);
  return (x + 0.05) / (y + 0.05);
};

// [foreground, background, minimum on light, minimum on dark]. A minimum is the lowest ratio
// the README still promises for that pair: 4.5 is body text, 3 is large text only, null is
// no promise (text-tertiary is for placeholders and disabled states, and fails on light by design).
const pairs = [
  ["text-primary", "bg-primary", 7, 7],
  ["text-body", "bg-primary", 4.5, 4.5],
  ["text-body", "bg-secondary", 4.5, 4.5],
  ["text-dark", "bg-primary", 4.5, 4.5],
  ["text-secondary", "bg-primary", 3, 4.5],
  ["text-secondary", "bg-secondary", 3, 4.5],
  ["text-tertiary", "bg-primary", null, 4.5],
  ["text-tertiary", "bg-secondary", null, 3],
];
const failures = [];
console.log("| Pair | Light | Dark |\n|---|---|---|");
for (const [fg, bg, minLight, minDark] of pairs) {
  const cell = (theme, min) => {
    const r = ratio(t.color.theme[theme][fg].value, t.color.theme[theme][bg].value);
    if (min !== null && r < min) failures.push(`${fg} on ${bg} (${theme}): ${r.toFixed(2)}:1 is below the ${min}:1 minimum`);
    return r.toFixed(2) + ":1 " + (r >= 4.5 ? "pass" : r >= 3 ? "large text only" : "fail");
  };
  console.log(`| \`${fg}\` on \`${bg}\` | ${cell("light", minLight)} | ${cell("dark", minDark)} |`);
}
// The pairs the components in components/estabeed-components.css rely on. Text needs 4.5,
// and a border or focus ring that marks a control needs 3 (WCAG 2.2, 1.4.11 non-text contrast).
const componentPairs = [
  ["Button label", "text-inverse", "bg-emphasis", 4.5],
  ["Button label, hover or pressed", "text-primary", "bg-hover", 4.5],
  ["Button label, pressed", "text-primary", "bg-active", 4.5],
  ["Input text", "text-primary", "bg-primary", 4.5],
  ["Input and secondary button outline", "border-strong", "bg-primary", 3],
  ["Focus ring", "text-primary", "bg-primary", 3],
  ["Card text", "text-body", "bg-secondary", 4.5],
  ["Card title", "text-primary", "bg-secondary", 4.5],
  ["Accordion title, hover", "text-primary", "bg-hover", 4.5],
];
console.log("\n| Component pair | Light | Dark |\n|---|---|---|");
for (const [name, fg, bg, min] of componentPairs) {
  const cell = (theme) => {
    const r = ratio(t.color.theme[theme][fg].value, t.color.theme[theme][bg].value);
    if (r < min) failures.push(`${name}: ${fg} on ${bg} (${theme}) is ${r.toFixed(2)}:1, below the ${min}:1 minimum`);
    return r.toFixed(2) + ":1 " + (r >= min ? "pass" : "fail");
  };
  console.log(`| ${name} (\`${fg}\` on \`${bg}\`) | ${cell("light")} | ${cell("dark")} |`);
}
const coral = ratio(t.color.primitive["accent-coral"].value, t.color.theme.light["bg-primary"].value);
const coralDark = ratio(t.color.primitive["accent-coral"].value, t.color.theme.dark["bg-primary"].value);
for (const [theme, r] of [["light", coral], ["dark", coralDark]]) {
  if (r < 3) failures.push(`Invalid input outline: accent-coral on bg-primary (${theme}) is ${r.toFixed(2)}:1, below the 3:1 minimum`);
}
console.log(`\nInvalid input outline (\`accent-coral\` on \`bg-primary\`): ${coral.toFixed(2)}:1 light, ${coralDark.toFixed(2)}:1 dark, minimum 3:1`);
const raw = (a, b) => ratio(t.color.primitive[a].value, t.color.primitive[b].value).toFixed(2) + ":1";
console.log("\nFixed pairs: grey-500 on white", raw("grey-500", "white"), "| grey-700 on white", raw("grey-700", "white"), "| grey-500 on grey-900", raw("grey-500", "grey-900"), "| grey-300 on grey-900", raw("grey-300", "grey-900"));

if (failures.length) {
  console.log("\nContrast check failed:\n" + failures.map((f) => "- " + f).join("\n"));
  process.exit(1);
}
console.log("\nContrast check passed: every pair meets its minimum.");
