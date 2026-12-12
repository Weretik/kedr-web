import { createCalculatorOrder } from './calculator-order';

import type { CalculatorLine } from '@site/cart/model';

const line = (code: number, quantity = 2): CalculatorLine => ({
  entry: { code, quantity },
  product: { code, title: `Ручка ${code}`, slug: `r-${code}`, unitPrice: 100, inStock: true },
  status: 'orderable',
});
const contacts = (order: ReturnType<typeof createCalculatorOrder>) => {
  order.setDraft('firstName', 'Ірина');
  order.setDraft('phone', '0501234567');
};

describe('calculator order', () => {
  it('formats the phone and refuses to send invalid contacts, marking every field', async () => {
    const submit = vi.fn();
    const order = createCalculatorOrder(submit, () => 'key');
    order.setDraft('phone', '0501234567');
    expect(order.getSnapshot().draft.phone).toBe('+38 (050) 123-45-67');
    await order.submit([line(1)]);
    expect(submit).not.toHaveBeenCalled();
    expect(order.getSnapshot().result).toMatchObject({ kind: 'validation' });
    expect(order.getSnapshot().touched).toEqual({ firstName: true, phone: true, comment: true });
  });

  it('sends only orderable lines once at a time and keeps a receipt after success', async () => {
    let resolve!: (value: unknown) => void;
    const submit = vi.fn<(command: unknown) => Promise<unknown>>(
      () => new Promise((done) => (resolve = done)),
    );
    const order = createCalculatorOrder(submit as never, () => 'key-1');
    contacts(order);
    const lines = [line(1), { ...line(2), status: 'out-of-stock' as const }];
    const first = order.submit(lines);
    const second = order.submit(lines);
    expect(second).toBe(first);
    await Promise.resolve();
    expect(submit).toHaveBeenCalledTimes(1);
    expect(submit.mock.calls[0]?.[0]).toMatchObject({
      requestKey: 'key-1',
      lines: [{ productId: '1', quantity: 2 }],
    });
    expect(order.getSnapshot().pending).toBe(true);
    resolve({ kind: 'created', orderId: '550e8400-e29b-41d4-a716-446655440000' });
    await Promise.all([first, second]);
    expect(order.getSnapshot()).toMatchObject({
      pending: false,
      receipt: { orderId: '550e8400-e29b-41d4-a716-446655440000', totals: { total: 200 } },
    });
  });

  it('repeats an unknown outcome with the same key and a changed order with a new one', async () => {
    const keys = ['k1', 'k2'];
    const submit = vi.fn(async () => ({ kind: 'uncertain' as const, messages: [] }));
    const order = createCalculatorOrder(submit, () => keys.shift()!);
    contacts(order);
    await order.submit([line(1)]);
    await order.submit([line(1)]);
    await order.submit([line(1, 3)]);
    expect(
      submit.mock.calls.map((call) => (call as unknown as [{ requestKey: string }])[0].requestKey),
    ).toEqual(['k1', 'k1', 'k2']);
  });

  it('answers a thrown action as an unknown outcome and resets after a new calculation', async () => {
    const order = createCalculatorOrder(
      vi.fn(async () => Promise.reject(new Error('net'))),
      () => 'k',
    );
    contacts(order);
    await order.submit([line(1)]);
    expect(order.getSnapshot().result).toEqual({ kind: 'uncertain', messages: [] });
    order.reset();
    expect(order.getSnapshot()).toMatchObject({ result: null, receipt: null, pending: false });
  });
});

describe('calculator field errors', () => {
  it('shows local errors only for touched fields', async () => {
    const { calculatorFieldErrors } = await import('./calculator-order');
    const order = createCalculatorOrder(vi.fn(), () => 'k');
    expect(calculatorFieldErrors(order.getSnapshot())).toEqual({});
    order.touch('phone');
    expect(calculatorFieldErrors(order.getSnapshot()).phone).toBeDefined();
    expect(calculatorFieldErrors(order.getSnapshot()).firstName).toBeUndefined();
  });
});
