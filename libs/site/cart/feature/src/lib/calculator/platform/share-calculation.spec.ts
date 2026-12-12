import { shareCalculation } from './share-calculation';

describe('shareCalculation', () => {
  it('uses the system share sheet when there is one', async () => {
    const share = vi.fn(async () => undefined);
    expect(await shareCalculation({ url: 'u', title: 't' }, { share })).toBe('shared');
    expect(share).toHaveBeenCalledWith({ url: 'u', title: 't' });
  });

  it('treats a dismissed share sheet as nothing to report', async () => {
    const share = vi.fn(async () => Promise.reject(new DOMException('no', 'AbortError')));
    expect(await shareCalculation({ url: 'u', title: 't' }, { share })).toBe('cancelled');
  });

  it('copies the link otherwise and reports a failed copy', async () => {
    const writeText = vi.fn(async () => undefined);
    expect(await shareCalculation({ url: 'u', title: 't' }, { clipboard: { writeText } })).toBe(
      'copied',
    );
    expect(writeText).toHaveBeenCalledWith('u');
    const broken = vi.fn(async () => Promise.reject(new Error('denied')));
    expect(
      await shareCalculation({ url: 'u', title: 't' }, { clipboard: { writeText: broken } }),
    ).toBe('failed');
    expect(await shareCalculation({ url: 'u', title: 't' }, {})).toBe('failed');
  });
});
