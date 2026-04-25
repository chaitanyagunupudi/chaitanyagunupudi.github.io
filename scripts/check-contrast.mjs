#!/usr/bin/env node
/**
 * WCAG AA contrast checker for theme tokens defined in src/index.css.
 *
 * Parses HSL CSS variables from `:root` (light) and `.dark` blocks,
 * then evaluates a curated set of foreground/background pairs against
 * WCAG 2.1 AA thresholds:
 *   - Normal text: >= 4.5:1
 *   - Large text (>=18pt or 14pt bold): >= 3:1
 *   - UI components / graphics: >= 3:1
 *
 * Usage:
 *   node scripts/check-contrast.mjs
 *   node scripts/check-contrast.mjs --json
 *
 * Exit code is non-zero if any pair fails its required threshold,
 * which makes it suitable for CI.
 */

import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";

const __dirname = dirname(fileURLToPath(import.meta.url));
const CSS_PATH = resolve(__dirname, "../src/index.css");

// ---------- Color math ----------
function hslToRgb(h, s, l) {
  s /= 100;
  l /= 100;
  const k = (n) => (n + h / 30) % 12;
  const a = s * Math.min(l, 1 - l);
  const f = (n) =>
    l - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1)));
  return [f(0), f(8), f(4)].map((v) => Math.round(v * 255));
}

function relLuminance([r, g, b]) {
  const srgb = [r, g, b]
    .map((v) => v / 255)
    .map((v) => (v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4)));
  return 0.2126 * srgb[0] + 0.7152 * srgb[1] + 0.0722 * srgb[2];
}

function contrastRatio(hslA, hslB) {
  const La = relLuminance(hslToRgb(...hslA));
  const Lb = relLuminance(hslToRgb(...hslB));
  const [light, dark] = La > Lb ? [La, Lb] : [Lb, La];
  return (light + 0.05) / (dark + 0.05);
}

// ---------- CSS parsing ----------
function extractBlock(css, selector) {
  // Match selector { ... } accounting for nested braces (one level is enough here).
  const re = new RegExp(`${selector.replace(/[.*+?^${}()|[\\]\\\\]/g, "\\$&")}\\s*\\{([\\s\\S]*?)\\n\\s*\\}`);
  const m = css.match(re);
  return m ? m[1] : "";
}

function parseHslTokens(block) {
  const tokens = {};
  const re = /--([\w-]+)\s*:\s*([\d.]+)\s+([\d.]+)%\s+([\d.]+)%\s*;/g;
  let m;
  while ((m = re.exec(block))) {
    tokens[m[1]] = [parseFloat(m[2]), parseFloat(m[3]), parseFloat(m[4])];
  }
  return tokens;
}

// ---------- Pair definitions ----------
// type: "text" => AA 4.5, "large" => AA 3.0, "ui" => AA 3.0
const PAIRS = [
  { fg: "foreground", bg: "background", type: "text", note: "Body text" },
  { fg: "card-foreground", bg: "card", type: "text", note: "Card text" },
  { fg: "popover-foreground", bg: "popover", type: "text", note: "Popover text" },
  { fg: "muted-foreground", bg: "background", type: "text", note: "Muted text on bg" },
  { fg: "muted-foreground", bg: "card", type: "text", note: "Muted text on card" },
  { fg: "muted-foreground", bg: "muted", type: "text", note: "Muted text on muted" },
  { fg: "primary-foreground", bg: "primary", type: "text", note: "Primary button text" },
  { fg: "secondary-foreground", bg: "secondary", type: "text", note: "Secondary button text" },
  { fg: "accent-foreground", bg: "accent", type: "text", note: "Accent button text" },
  { fg: "destructive-foreground", bg: "destructive", type: "text", note: "Destructive text" },
  { fg: "primary", bg: "background", type: "text", note: "Primary text/link on bg" },
  { fg: "primary", bg: "card", type: "text", note: "Primary text/link on card" },
  { fg: "accent", bg: "background", type: "text", note: "Accent text on bg" },
  { fg: "accent", bg: "card", type: "text", note: "Accent text on card" },
  { fg: "primary", bg: "background", type: "ui", note: "Primary UI element on bg" },
  { fg: "border", bg: "background", type: "ui", note: "Border on bg" },
  { fg: "ring", bg: "background", type: "ui", note: "Focus ring on bg" },
  { fg: "sidebar-foreground", bg: "sidebar-background", type: "text", note: "Sidebar text" },
  { fg: "sidebar-primary-foreground", bg: "sidebar-primary", type: "text", note: "Sidebar primary text" },
  { fg: "sidebar-accent-foreground", bg: "sidebar-accent", type: "text", note: "Sidebar accent text" },
];

const THRESHOLDS = { text: 4.5, large: 3.0, ui: 3.0 };

// ---------- ANSI colors ----------
const C = {
  reset: "\x1b[0m",
  bold: "\x1b[1m",
  dim: "\x1b[2m",
  red: "\x1b[31m",
  green: "\x1b[32m",
  yellow: "\x1b[33m",
  cyan: "\x1b[36m",
  gray: "\x1b[90m",
};

function fmtHsl([h, s, l]) {
  return `hsl(${h} ${s}% ${l}%)`;
}

function evaluateMode(modeName, tokens) {
  const results = [];
  for (const pair of PAIRS) {
    const fg = tokens[pair.fg];
    const bg = tokens[pair.bg];
    if (!fg || !bg) {
      results.push({ ...pair, mode: modeName, missing: true });
      continue;
    }
    const ratio = contrastRatio(fg, bg);
    const required = THRESHOLDS[pair.type];
    results.push({
      ...pair,
      mode: modeName,
      ratio,
      required,
      pass: ratio >= required,
      fgHsl: fg,
      bgHsl: bg,
    });
  }
  return results;
}

function printResults(modeName, results) {
  console.log(`\n${C.bold}${C.cyan}== ${modeName.toUpperCase()} MODE ==${C.reset}`);
  const colWidths = { note: 30, pair: 42, ratio: 10, req: 6, status: 6 };
  console.log(
    C.dim +
      "Note".padEnd(colWidths.note) +
      "Pair (fg on bg)".padEnd(colWidths.pair) +
      "Ratio".padEnd(colWidths.ratio) +
      "Req".padEnd(colWidths.req) +
      "Status" +
      C.reset
  );
  console.log(C.dim + "-".repeat(96) + C.reset);

  for (const r of results) {
    const pairLabel = `${r.fg} / ${r.bg}`.padEnd(colWidths.pair);
    if (r.missing) {
      console.log(
        r.note.padEnd(colWidths.note) +
          pairLabel +
          `${C.yellow}MISSING TOKEN${C.reset}`
      );
      continue;
    }
    const ratioStr = `${r.ratio.toFixed(2)}:1`.padEnd(colWidths.ratio);
    const reqStr = `${r.required}`.padEnd(colWidths.req);
    const status = r.pass
      ? `${C.green}PASS${C.reset}`
      : `${C.red}FAIL${C.reset}`;
    console.log(
      r.note.padEnd(colWidths.note) + pairLabel + ratioStr + reqStr + status
    );
    if (!r.pass) {
      console.log(
        C.gray +
          "  " +
          `↳ fg=${fmtHsl(r.fgHsl)}  bg=${fmtHsl(r.bgHsl)}  (need ≥ ${r.required}:1)` +
          C.reset
      );
    }
  }
}

function main() {
  const jsonOnly = process.argv.includes("--json");
  const css = readFileSync(CSS_PATH, "utf8");
  const lightBlock = extractBlock(css, ":root");
  const darkBlock = extractBlock(css, "\\.dark");

  if (!lightBlock) {
    console.error(`${C.red}Could not find :root block in ${CSS_PATH}${C.reset}`);
    process.exit(2);
  }

  const lightTokens = parseHslTokens(lightBlock);
  const darkTokensRaw = parseHslTokens(darkBlock);
  // Dark mode inherits any token it does not override.
  const darkTokens = { ...lightTokens, ...darkTokensRaw };

  const lightResults = evaluateMode("light", lightTokens);
  const darkResults = evaluateMode("dark", darkTokens);
  const all = [...lightResults, ...darkResults];
  const failures = all.filter((r) => !r.missing && !r.pass);
  const missing = all.filter((r) => r.missing);

  if (jsonOnly) {
    console.log(
      JSON.stringify(
        { light: lightResults, dark: darkResults, failures, missing },
        null,
        2
      )
    );
  } else {
    printResults("light", lightResults);
    printResults("dark", darkResults);

    console.log(`\n${C.bold}Summary${C.reset}`);
    console.log(`  Pairs checked : ${all.length - missing.length}`);
    console.log(
      `  ${failures.length === 0 ? C.green : C.red}Failures      : ${failures.length}${C.reset}`
    );
    if (missing.length) {
      console.log(`  ${C.yellow}Missing tokens: ${missing.length}${C.reset}`);
    }

    if (failures.length) {
      console.log(`\n${C.red}${C.bold}WCAG AA failures:${C.reset}`);
      for (const f of failures) {
        console.log(
          `  - [${f.mode}] ${f.note} (${f.fg}/${f.bg}): ${f.ratio.toFixed(2)}:1 < ${f.required}:1`
        );
      }
    } else {
      console.log(`\n${C.green}All theme token pairs pass WCAG AA. ✅${C.reset}`);
    }
  }

  process.exit(failures.length === 0 ? 0 : 1);
}

main();
