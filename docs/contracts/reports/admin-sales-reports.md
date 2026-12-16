# Admin sales reports consumer contract

## Machine contract

- OpenAPI: [OpenAPI snapshot](../openapi/openapi.json)
- Operations: `uploadAdminSalesMonth` (`POST /api/admin/reports/sales/months`, `multipart/form-data`), `getAdminSalesMonths` (`GET /api/admin/reports/sales/months`), `getAdminSalesByMonth` (`GET /api/admin/reports/sales/by-month`), `getAdminSalesBuyers` (`GET /api/admin/reports/sales/buyers`), `getAdminSalesDeviations` (`GET /api/admin/reports/sales/deviations`), `getAdminNameLinks` (`GET /api/admin/reports/sales/name-links`), `linkAdminName` (`PUT /api/admin/reports/sales/name-links`), `markAdminNameNotInAdmin` (`PUT /api/admin/reports/sales/name-links/not-in-admin`, a buyer 1C does not send; rows carry `notInAdmin`), `getAdminUploadKey`, `createAdminUploadKey`, `revokeAdminUploadKey` (`/api/admin/reports/upload-key`), `uploadSalesMonthsByKey` (`POST /api/reports/sales/months`, for the PowerShell script, not called by the admin), `getAdminLinkCandidates` (`GET /api/admin/reports/sales/name-links/candidates`)
- Generated types: `SalesMonthDto`, `UploadSalesMonthResponse`, `SalesByMonthDto`, `SalesBuyerDto`, `SalesDeviationsDto`, `NameLinksPageDto`, `LinkCandidateDto`, `LinkAdminNameRequest`
- Consumer: Admin [sales reports](../../features/admin/reports.md)
- Backend source: KedrStore spec `reports/001-sales-analysis`, module Reports; policy `RequireAdminRole`; the upload under the `Upload` rate limit, by-month and deviations under `HeavyOperation`

## Request projection

- Upload: the form field `file`, one .xlsx of the 1C report «Покупатель - Товар» (up to 10 MB). The month comes from the row «За период с … по …».
- By month: `product` (part of the name, words matched separately), `buyer` (a buyer key from `buyers`), `page`, `pageSize` up to 100. Empty filters are left out.
- Deviations: `month` (`YYYY-MM-DD`, first day), `threshold` 5–300 (default 30), `measure` `quantity` or `turnover`.
- Name links: `kind` `product` or `buyer`, `onlyUnlinked`, `search`, `page`, `pageSize`; candidates: `kind`, `search`, `limit`; link: `{ kind, name, targetCode }`.

## Response projection

- Months are oldest first; a month still running has `isWholeMonth: false`.
- Turnover is a list per currency (`UAH`, `USD`) and is never added across currencies. A deviation row of `turnover` carries its `currency`.
- `productCode` / `targetCode` are null while a name is not linked.
- Errors: 400 problem with `errors.file` for a wrong file and Ukrainian messages for bad values; 404 for a month that is not stored or a name or target that does not exist; 403 for anyone but Admin.

## Repeats

No `Idempotency-Key`: the upload replaces the month it reads from the file, and the link sets one target for one name, so a repeat changes nothing more. The Admin locks «Завантажити» and «Зберегти» while the request runs.
