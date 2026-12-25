import { describe, expect, it } from 'vitest';

import { reportSections, tabAddress } from './report-sections';
import { reportsPaths } from '../reports.paths';

describe('reportSections', () => {
  it('gives every report exactly one tab', () => {
    const paths = Object.values(reportSections).flatMap((section) =>
      section.tabs.map((tab) => tab.path),
    );
    expect([...paths].sort()).toEqual(Object.values(reportsPaths).sort());
  });
});

describe('tabAddress', () => {
  it('keeps the chosen period and drops the filters of the open tab', () => {
    expect(tabAddress('/reports/abc', '?period=month&month=2026-10-01&tab=over')).toBe(
      '/reports/abc?period=month&month=2026-10-01',
    );
  });

  it('is the plain path without a chosen period', () => {
    expect(tabAddress('/reports/abc', '?view=year')).toBe('/reports/abc');
  });
});
