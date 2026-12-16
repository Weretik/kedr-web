import { apiCall, apiClient, baseApi } from '@admin/shared/api-client';

import {
  mapPermissionCatalog,
  mapStaffRole,
  mapStaffRoles,
  toChangeRoleBody,
  toCreateRoleBody,
} from '../mappers/role.mapper';

import type { NewRoleInput, PermissionCatalog, RoleDraft, StaffRole } from '@admin/roles/model';

/** A role change also changes the role names and users on «Користувачі». */
const changedTags = ['StaffRoles', 'StaffAccounts'] as const;

/** «Ролі та доступ»: the roles, the fixed permission catalog, and create, change, delete. */
export const adminRolesApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getStaffRoles: build.query<StaffRole[], void>({
      queryFn: (_arg, { signal }) =>
        apiCall(apiClient.GET('/api/admin/roles', { signal }), mapStaffRoles),
      providesTags: ['StaffRoles'],
    }),
    getPermissionCatalog: build.query<PermissionCatalog, void>({
      queryFn: (_arg, { signal }) =>
        apiCall(apiClient.GET('/api/admin/roles/catalog', { signal }), mapPermissionCatalog),
    }),
    createStaffRole: build.mutation<StaffRole, NewRoleInput>({
      queryFn: (input, { signal }) =>
        apiCall(
          apiClient.POST('/api/admin/roles', { body: toCreateRoleBody(input), signal }),
          mapStaffRole,
        ),
      invalidatesTags: (result) => (result ? ['StaffRoles'] : []),
    }),
    updateStaffRole: build.mutation<StaffRole, { role: StaffRole; draft: RoleDraft }>({
      queryFn: ({ role, draft }, { signal }) =>
        apiCall(
          apiClient.PUT('/api/admin/roles/{roleId}', {
            params: { path: { roleId: role.id } },
            body: toChangeRoleBody(draft, role.version),
            signal,
          }),
          mapStaffRole,
        ),
      invalidatesTags: (result) => (result ? [...changedTags] : []),
    }),
    deleteStaffRole: build.mutation<void, { roleId: string; replacementRoleId: string | null }>({
      queryFn: ({ roleId, replacementRoleId }, { signal }) =>
        apiCall(
          apiClient.DELETE('/api/admin/roles/{roleId}', {
            params: {
              path: { roleId },
              query: replacementRoleId ? { replacementRoleId } : {},
            },
            signal,
          }),
        ),
      invalidatesTags: (_result, error) => (error ? [] : [...changedTags]),
    }),
  }),
});

export const {
  useCreateStaffRoleMutation,
  useDeleteStaffRoleMutation,
  useGetPermissionCatalogQuery,
  useGetStaffRolesQuery,
  useUpdateStaffRoleMutation,
} = adminRolesApi;
