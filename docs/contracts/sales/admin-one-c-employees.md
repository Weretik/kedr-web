# Admin 1C employees consumer contract

- OpenAPI: [OpenAPI snapshot](../openapi/openapi.json)
- Operation: `getAdminOneCEmployees` (`GET /api/admin/one-c-employees`), right `system.one-c-employees:view`
- Consumer: `@admin/one-c-employees/data-access`, page [«Співробітники 1С»](../../features/admin/one-c-employees.md)
- Backend source: KedrStore spec sales/012

`{ syncedAt, items: [{ id, name, email, phone }] }`: a read-only copy of the 1C list. The id is text, for example «Магазин»; email and phone are null when 1C sends nothing. A user is created from an employee through the existing [staff accounts](../identity/staff-accounts.md) operation; no link between them is stored.
