import { oneCEmployeeListSchema } from '../validators/one-c-employee.schemas';

import type { OneCEmployeeListDto } from '../contracts/one-c-employee.contract';
import type { OneCEmployeeList } from '@admin/one-c-employees/model';

export const mapOneCEmployeeList = (value: unknown): OneCEmployeeList =>
  oneCEmployeeListSchema.parse(value) satisfies OneCEmployeeListDto;
