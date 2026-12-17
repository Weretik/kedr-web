/** About the width of one digit of a bold 14 px bar label, with the side padding. */
const digitWidth = 8.5;
const padding = 6;
const minHeight = 20;

/**
 * The large white number inside a bar (owner 2026-12-17, as on the «Аналіз» charts), or null when
 * the bar is empty or too small for it, so a number never sticks out of its bar.
 */
export function barNumber(
  value: number | null,
  bar: { width: number; height: number },
  format: (value: number) => string,
): string | null {
  if (!value) return null;
  const text = format(Math.abs(value));
  const fits = bar.height >= minHeight && text.length * digitWidth + padding <= bar.width;
  return fits ? text : null;
}
