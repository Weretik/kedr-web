import type { operations } from '@shared/api-contracts';

export type OneCEmployeeListDto =
  operations['getAdminOneCEmployees']['responses'][200]['content']['application/json'];
