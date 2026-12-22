import { maskPhone } from './mask-phone';

describe('maskPhone', () => {
  it.each([
    ['068 713 5049', '068 713 …'],
    ['+380 68 713 50 49', '+380 68 713 …'],
    ['(068) 713-50-49', '(068) 713 …'],
  ])('hides the last four digits of %s', (display, masked) => {
    expect(maskPhone(display)).toBe(masked);
  });
});
