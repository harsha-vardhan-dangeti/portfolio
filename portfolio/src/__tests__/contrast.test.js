import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

// WCAG 2 contrast: small text needs at least 4.5:1 against its background.
const css = readFileSync(resolve(process.cwd(), 'src/styles/index.css'), 'utf8');

function tokens(selector) {
  const block = css.slice(css.indexOf(`${selector} {`)).split('}')[0];
  return Object.fromEntries([...block.matchAll(/--([\w-]+):\s*(#[0-9a-fA-F]{6})/g)].map(m => [m[1], m[2]]));
}

const lum = hex => {
  const c = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16) / 255)
    .map(v => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
};
const ratio = (a, b) => {
  const [hi, lo] = [lum(a), lum(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
};

const dark = tokens(':root');
const light = { ...dark, ...tokens('[data-theme="light"]') };

describe.each([['dark', dark], ['light', light]])('%s theme text contrast', (_, t) => {
  it.each(['txt', 'txt-2', 'txt-3', 'accent-txt'])('--%s is readable on every surface', name => {
    expect(t[name], `--${name} missing`).toBeDefined();
    ['bg', 'bg-surface', 'bg-surface-2'].forEach(bg => {
      expect(ratio(t[name], t[bg]), `--${name} on --${bg}`).toBeGreaterThanOrEqual(4.5);
    });
  });
});

describe('accent usage', () => {
  it('colours text with --accent-txt; --accent is kept for fills, borders and large display numbers', () => {
    // Display-size numbers and the hero word are large text (3:1 is enough), so they may use --accent.
    const allowed = /\.(ps-num|tl-num--current|sel-num|feat-num|arch-step|sk-num|talk-num|stat-val|hero-[\w-]+|qp-[\w-]+)\b/;
    const offenders = [];
    for (const rule of css.matchAll(/([^{}]+)\{([^{}]*)\}/g)) {
      const [, selector, body] = rule;
      if (/(^|[;\s])color:\s*var\(--accent\)/.test(body) && !allowed.test(selector)) offenders.push(selector.trim());
    }
    expect(offenders).toEqual([]);
  });
});
