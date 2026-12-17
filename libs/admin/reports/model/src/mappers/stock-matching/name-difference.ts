/** How a suggested movement name differs from a sales name (spec admin/reports/003 R-37). */
export type MatchVerdict = 'same' | 'extra' | 'size' | 'color';

export const matchVerdictLabels: Record<MatchVerdict, string> = {
  same: '',
  extra: 'є зайве слово',
  size: 'інший розмір або модель',
  color: 'інший колір або покриття',
};

/** Words that do not make another product: a brand prefix, «no name», «акція». */
const harmless = new Set(['kedr', 'class', 'no', 'name', 'акцiя', 'акція']);
/** Colors and coatings of the 1C names. */
const colors = new Set([
  'sn',
  'cp',
  'ab',
  'bk',
  'mab',
  'pb',
  'sb',
  'ss',
  'cr',
  'g',
  'ni',
  'bm',
  'sn/cp',
  'black',
  'mat',
  'чорний',
  'графіт',
  'сірий',
  'коричневий',
  'білий',
]);

const withoutUnit = (name: string) => name.replace(/\(шт\.\)/gi, ' ').trim();
const tokens = (name: string) =>
  withoutUnit(name)
    .toLowerCase()
    .replace(/[()]/g, ' ')
    .split(/[\s-]+/)
    .filter(Boolean);

/**
 * The words of the suggestion marked where the sales name does not have them, and the verdict: a
 * size or a model (digits), a color or coating, an extra word, or the same product.
 */
export function nameDifference(salesName: string, suggestion: string) {
  const own = new Set(withoutUnit(salesName).toLowerCase().split(/\s+/));
  const words = withoutUnit(suggestion)
    .split(/\s+/)
    .filter(Boolean)
    .map((text) => ({ text, differs: !own.has(text.toLowerCase()) }));
  const differing = words.filter((word) => word.differs).map((word) => word.text.toLowerCase());
  const salesTokens = new Set(tokens(salesName));
  const suggestionTokens = new Set(tokens(suggestion));
  const colorDiffers = [...colors].some(
    (color) => salesTokens.has(color) !== suggestionTokens.has(color),
  );
  const verdict: MatchVerdict = differing.some((word) => /\d/.test(word))
    ? 'size'
    : colorDiffers
      ? 'color'
      : differing.every((word) => harmless.has(word))
        ? 'same'
        : 'extra';
  return { words, verdict };
}
