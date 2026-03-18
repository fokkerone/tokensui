/**
 * Compares Style Dictionary output against styles/globals.css.
 * Checks that all CSS custom properties defined in globals.css
 * are present with matching values in the generated tokens.css.
 */

import { readFileSync } from 'fs';
import { resolve, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dir = dirname(fileURLToPath(import.meta.url));
const root = resolve(__dir, '..');

const generated = readFileSync(resolve(root, 'tokens/output/tokens.css'), 'utf-8');
const original = readFileSync(resolve(root, 'styles/globals.css'), 'utf-8');

// ─── Extract CSS vars from a named block ─────────────────────────────────────

function normalizeValue(v) {
  // Collapse multiple spaces, then remove spaces around arithmetic operators
  // so calc(var(--spacing)* 6) == calc(var(--spacing) * 6) == calc(var(--spacing)*6)
  return v.replace(/\s+/g, ' ').replace(/\s*([*\/])\s*/g, '$1').trim();
}

function extractBlock(css, selector) {
  // selector is a literal string — we escape it for use in regex
  const escaped = selector.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const regex = new RegExp(`${escaped}\\s*\\{([^}]+)\\}`, 'gs');
  const vars = {};
  let match;
  while ((match = regex.exec(css)) !== null) {
    const block = match[1];
    const varRegex = /(--[\w-]+)\s*:\s*([^;]+);/g;
    let varMatch;
    while ((varMatch = varRegex.exec(block)) !== null) {
      vars[varMatch[1].trim()] = normalizeValue(varMatch[2]);
    }
  }
  return vars;
}

// ─── Compare two var maps ─────────────────────────────────────────────────────

function compare(label, expected, actual) {
  let pass = true;
  const missing = [];
  const mismatch = [];

  for (const [key, val] of Object.entries(expected)) {
    if (!(key in actual)) {
      missing.push(`  ${key}: ${val}`);
      pass = false;
    } else if (actual[key] !== val) {
      mismatch.push(`  ${key}\n    expected: ${val}\n    got:      ${actual[key]}`);
      pass = false;
    }
  }

  if (pass) {
    console.log(`✓  ${label} — ${Object.keys(expected).length} variables match`);
  } else {
    console.log(`✗  ${label}`);
    if (missing.length) {
      console.log(`   Missing (${missing.length}):`);
      missing.forEach((m) => console.log(m));
    }
    if (mismatch.length) {
      console.log(`   Value mismatch (${mismatch.length}):`);
      mismatch.forEach((m) => console.log(m));
    }
  }
  return pass;
}

// ─── Run checks ──────────────────────────────────────────────────────────────

// Selectors are literal strings — extractBlock escapes them for regex.
// '@theme' matches only '@theme {' (not '@theme inline {') because \s*{ fails on 'inline'.
const blocks = [
  [':root', ':root'],
  ['.dark', '.dark'],
  ['@theme inline', '@theme inline'],
  ['@theme', '@theme'],
];

let allPass = true;

for (const [label, selector] of blocks) {
  const expected = extractBlock(original, selector);
  const actual = extractBlock(generated, selector);
  if (Object.keys(expected).length === 0) {
    console.log(`⚠  ${label} — no vars found in globals.css (skipped)`);
    continue;
  }
  if (!compare(label, expected, actual)) allPass = false;
}

console.log('');
if (allPass) {
  console.log('All checks passed ✓');
} else {
  console.log('Some checks failed — see above');
  process.exit(1);
}
