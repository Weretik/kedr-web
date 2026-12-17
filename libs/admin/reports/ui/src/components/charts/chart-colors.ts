import { useTheme } from '@mui/material/styles';

/** Colors every report chart takes from the admin theme, so light and dark schemes both fit. */
export interface ChartColors {
  /** Bars and lines: the brand green. */
  main: string;
  /** Pale green: above the mean, class B, a running month. */
  pale: string;
  /** The empty track of a bar, a weak heat cell. */
  track: string;
  /** Earlier months next to the highlighted one. */
  muted: string;
  /** The chosen month's bar: dark grey. */
  reference: string;
  /** The dashed «зазвичай» line: yellow, a third color next to green (owner 2026-12-17); readable on both schemes. */
  usual: string;
  /** The dotted median line: blue, apart from the yellow average (owner 2026-12-17). */
  median: string;
  /** A fall: this month's bar of a sagging row. */
  bad: string;
  /** A warning: amber bars of «Склад» (spec admin/reports/003 R-27). */
  warn: string;
  /** The blue stock line and «під замовлення». */
  line: string;
}

/** A color at 40 %: the pale twin of a bar (a running month, «вище середнього», class B). */
export const paleColor = (color: string) => `color-mix(in srgb, ${color} 40%, transparent)`;
const usualYellow = '#E0A800';
const medianBlue = '#2F7FC1';

/**
 * The one place the report charts get their colors (owner 2026-12-16: charts in the project colors).
 * With CSS variables on, the values are `var(--mui-…)`, which SVG fills accept.
 */
export function useChartColors(): ChartColors {
  const theme = useTheme();
  const palette = (theme.vars ?? theme).palette;
  return {
    main: palette.primary.main,
    pale: paleColor(palette.primary.main),
    track: palette.action.hover,
    muted: palette.text.disabled,
    reference: palette.text.secondary,
    usual: usualYellow,
    median: medianBlue,
    bad: palette.error.main,
    warn: palette.warning.main,
    line: palette.info.main,
  };
}

/** A softer twin of a bar color, easier on the eyes (owner 2026-12-17: «більш м'які кольори»). */
export const softColor = (color: string) => `color-mix(in srgb, ${color} 72%, white)`;
