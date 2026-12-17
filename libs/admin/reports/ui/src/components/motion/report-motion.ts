import { keyframes } from '@mui/material/styles';

/**
 * The motion of «Звіти» (owner 2026-12-17: light, clear animations everywhere, «живі» marks on the
 * running month). Reduced motion is honored by the admin theme baseline.
 */
export const reportEase = 'cubic-bezier(0.2, 0.8, 0.2, 1)';

/** A block fades in and rises 8 px, once. */
export const riseIn = keyframes`
  from { opacity: 0; transform: translateY(8px); }
  to { opacity: 1; transform: none; }
`;

/** The pale bar of the running month breathes. */
export const breathe = keyframes`
  0%, 100% { opacity: 1; }
  50% { opacity: 0.55; }
`;

/** A ring grows from the point of the running month and fades. */
export const pulseRing = keyframes`
  from { opacity: 0.6; transform: scale(1); }
  to { opacity: 0; transform: scale(3); }
`;

/** The dashed «на повний місяць» tail flows forward (dash 4 + gap 4). */
export const flowDash = keyframes`
  from { stroke-dashoffset: 16; }
  to { stroke-dashoffset: 0; }
`;

/** A gap (a month without purchases) blinks softly. */
export const blink = keyframes`
  0%, 100% { opacity: 0.25; }
  50% { opacity: 0.9; }
`;

/** A problem frame glows softly (spec admin/reports/003 R-27); the color comes from `--glow-color`. */
export const softGlow = keyframes`
  0%, 100% { box-shadow: 0 0 0 0 transparent; }
  50% { box-shadow: 0 0 0 4px var(--glow-color); }
`;

/** A problem chip, cell or point blinks softly. */
export const softBlink = keyframes`
  0%, 100% { opacity: 1; }
  50% { opacity: 0.45; }
`;

/** A bar fills from the left, once. */
export const growWidth = keyframes`
  from { transform: scaleX(0); }
  to { transform: none; }
`;

/** A small bar grows from its foot, once. */
export const growUp = keyframes`
  from { transform: scaleY(0); }
  to { transform: none; }
`;

/** A line draws itself once (the path has `pathLength={1}` and `strokeDasharray: 1`). */
export const drawLine = keyframes`
  from { stroke-dashoffset: 1; }
  to { stroke-dashoffset: 0; }
`;

/** A bar grows from the zero line once (`transform-origin` on the zero line). */
export const growBar = keyframes`
  from { transform: scaleY(0); }
  to { transform: scaleY(1); }
`;
