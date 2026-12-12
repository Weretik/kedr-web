import { renderToString } from 'react-dom/server';

import { CalculatorPage } from './calculator-page';

vi.mock('./calculator-controller', () => ({ CalculatorController: () => null }));
it.each(['uk', 'ru'] as const)('renders the localized frame for %s', (locale) => {
  const html = renderToString(<CalculatorPage locale={locale} />);
  expect(html).toContain('/' + locale + '/catalog');
  expect(html).toContain(locale === 'uk' ? 'Розрахунок' : 'Расчёт');
  expect(html).not.toContain('kedr_calc_v1');
});
