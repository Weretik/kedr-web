import {
  permissionCatalogSchema,
  staffRoleListSchema,
  staffRoleSchema,
} from '../validators/role.schemas';

import type {
  ChangeRoleBody,
  CreateRoleBody,
  PermissionCatalogDto,
  StaffRoleDto,
} from '../contracts/role.contract';
import type { NewRoleInput, PermissionCatalog, RoleDraft, StaffRole } from '@admin/roles/model';

const toRole = (dto: StaffRoleDto): StaffRole => ({
  ...dto,
  permissions: new Set(dto.permissions),
});

export const mapStaffRole = (value: unknown): StaffRole =>
  toRole(staffRoleSchema.parse(value) satisfies StaffRoleDto);

export const mapStaffRoles = (value: unknown): StaffRole[] =>
  staffRoleListSchema.parse(value).map(toRole);

export const mapPermissionCatalog = (value: unknown): PermissionCatalog =>
  permissionCatalogSchema.parse(value) satisfies PermissionCatalogDto;

const optionalText = (text: string): string | null => text.trim() || null;

export const toCreateRoleBody = (input: NewRoleInput): CreateRoleBody => ({
  title: input.title.trim(),
  description: optionalText(input.description),
  copyFromRoleId: input.copyFromRoleId,
});

/** The whole permission set, sorted so a repeat sends the same body. */
export const toChangeRoleBody = (draft: RoleDraft, version: number): ChangeRoleBody => ({
  title: draft.title.trim(),
  description: optionalText(draft.description),
  permissions: [...draft.permissions].sort(),
  version,
});
