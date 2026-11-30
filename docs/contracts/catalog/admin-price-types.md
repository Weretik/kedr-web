# Admin price types consumer contract

## Machine contract

- OpenAPI: [OpenAPI snapshot](../openapi/openapi.json)
- Operations: `getAdminPriceTypes` (`GET /api/admin/price-types`), `setAdminPriceTypeCurrency` (`PUT /api/admin/price-types/{priceTypeId}/currency`)
- Consumer: `@admin/price-types/data-access`, page [«Типи цін»](../../features/admin/price-types.md); generated types stay in `data-access/src/contracts`.
- Backend source: KedrStore spec sales/010, operations `getAdminPriceTypes` and `setAdminPriceTypeCurrency` (price type owns its currency). Read and change: policy CanManageProducts (Manager, Seo, and Admin); global rate limit.

## Projection

- List: `[{ id, name, currency }]`, `currency` is `'UAH' | 'USD'`; the Admin keeps the server order and validates the currency at runtime (another code fails the parse).
- Change: body `{ currency }`, response the saved `{ id, name, currency }`; the list tag reloads after success.
- Errors: 404 unknown type («Цього типу ціни вже немає. Оновіть список.»), 409 when the type is the site retail type (the server's Ukrainian message is shown in the panel), 400 invalid currency, 403 for a role without the right.

## Repeats

No `Idempotency-Key`: the change sets a target value, so a repeat changes nothing more. The panel locks «Зберегти» and closing while the request runs, and RTK Query does not retry mutations.
