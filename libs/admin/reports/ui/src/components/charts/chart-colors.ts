import { useTheme } from '@mui/material/styles';

/** Colors every report chart takes from the admin theme, so light and dark schemes both fit. */
export interface ChartColors {
  /** Bars and lines: the brand green. */
  main: string;
  /** Earlier months next to the highlighted one. */
  muted: string;
  /** The «зазвичай» line. */
  reference: string;
  /** A fall: this month's bar of a sagging row. */
  bad: string;
}

/**
 * The one place the report charts get their colors (owner 2026-12-16: charts in the project colors).
 * With CSS variables on, the values are `var(--mui-…)`, which SVG fills accept.
 */
export function useChartColors(): ChartColors {
  const theme = useTheme();
  const palette = (theme.vars ?? theme).palette;
  return {
    main: palette.primary.main,
    muted: palette.text.disabled,
    reference: palette.text.secondary,
    bad: palette.error.main,
  };
}
