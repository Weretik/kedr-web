import { expect, it } from 'vitest';

import { encodeDraft, decodeDraft } from './draft-codec';

it('shares only identity and quantity', () => {
  const row = { sku: '123', quantity: 1000, name: 'private' };
  expect(encodeDraft([row])).toBe('#v1=123.1000');
  expect(decodeDraft(encodeDraft([row]))).toEqual([{ sku: '123', quantity: 1000 }]);
});
it.each([
  '#v2=1.2',
  '#v1=1.1,1.2',
  '#v1=0.2',
  '#v1=1.0',
  '#v1=1.1x',
  '#v1=2147483648.1',
  '#v1=1.1001',
])('rejects %s', (v) => expect(decodeDraft(v)).toBeNull());
