/** «1 позиція», «3 позиції», «5 позицій». */
export function positionsLabel(count: number): string {
  const lastTwo = count % 100;
  const last = count % 10;
  const word =
    last === 1 && lastTwo !== 11
      ? 'позиція'
      : last >= 2 && last <= 4 && (lastTwo < 12 || lastTwo > 14)
        ? 'позиції'
        : 'позицій';
  return `${count} ${word}`;
}
