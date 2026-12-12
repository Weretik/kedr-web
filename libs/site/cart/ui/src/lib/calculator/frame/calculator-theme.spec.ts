import { readFileSync } from 'node:fs';
import { join } from 'node:path';

const css = readFileSync(join(import.meta.dirname, 'calculator-theme.module.css'), 'utf8');

const tokens = (selector: string): Record<string, string> => {
  const start = css.indexOf(`${selector} {`);
  const block = css.slice(start, css.indexOf('}', start));
  return Object.fromEntries(
    [...block.matchAll(/(--oc-[\w-]+):\s*(#[0-9a-f]{6})/gi)].map((m) => [m[1]!, m[2]!]),
  );
};

const luminance = (hex: string) => {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r! + 0.7152 * g! + 0.0722 * b!;
};
const contrast = (a: string, b: string) => {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi! + 0.05) / (lo! + 0.05);
};

/** Text pairs of the concept: body text needs 4.5:1 (WCAG AA). */
const PAIRS: [string, string][] = [
  ['--oc-ink', '--oc-paper'],
  ['--oc-ink-2', '--oc-paper'],
  ['--oc-ink-3', '--oc-paper'],
  ['--oc-ink-3', '--oc-paper-2'],
  ['--oc-ink', '--oc-desk'],
  ['--oc-on-ink', '--oc-ink'],
  ['--oc-ok', '--oc-ok-bg'],
  ['--oc-warn', '--oc-warn-bg'],
  ['--oc-bad', '--oc-bad-bg'],
  ['--oc-tape-fg', '--oc-tape'],
  ['--oc-tape-2', '--oc-tape'],
];

describe.each([
  ['light', '.root'],
  ['dark', ':global(.dark) .root'],
])('calculator tokens in the %s theme', (_theme, selector) => {
  const values = { ...tokens('.root'), ...tokens(selector) };
  it.each(PAIRS)('%s on %s passes WCAG AA', (text, background) => {
    expect(contrast(values[text]!, values[background]!)).toBeGreaterThanOrEqual(4.5);
  });
});
