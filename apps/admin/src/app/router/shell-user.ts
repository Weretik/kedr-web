import { isAdministrator } from '@admin/core/auth';

import type { SessionUser } from '@admin/core/auth';
import type { AdminShellUser } from '@admin/core/shell';

type ShellRoleTexts = Pick<AdminShellUser, 'cabinetTitle' | 'roleBadge' | 'roleLabel'>;

const adminTexts: ShellRoleTexts = {
  cabinetTitle: 'Кабінет адміністратора',
  roleBadge: 'Admin',
  roleLabel: 'Адміністратор',
};
const seoAdminTexts: ShellRoleTexts = {
  cabinetTitle: 'Кабінет SEO-адміна',
  roleBadge: 'SEO',
  roleLabel: 'SEO-адмін',
};
const seoTexts: ShellRoleTexts = {
  cabinetTitle: 'Кабінет SEO-спеціаліста',
  roleBadge: 'SEO',
  roleLabel: 'SEO-спеціаліст',
};
const managerTexts: ShellRoleTexts = {
  cabinetTitle: 'Кабінет менеджера',
  roleBadge: 'Manager',
  roleLabel: 'Менеджер',
};
/** A role made in «Ролі та доступ»; its title from the session replaces the label. */
const staffTexts: ShellRoleTexts = {
  cabinetTitle: 'Кабінет співробітника',
  roleBadge: 'Staff',
  roleLabel: 'Співробітник',
};

const textsFor = (roles: readonly string[]): ShellRoleTexts => {
  if (roles.includes('SeoAdmin')) return seoAdminTexts;
  if (roles.includes('Admin')) return adminTexts;
  if (roles.includes('Seo')) return seoTexts;
  return roles.includes('Manager') ? managerTexts : staffTexts;
};

export const toShellUser = (user: SessionUser): AdminShellUser => {
  return {
    ...textsFor(user.roles),
    roleLabel: user.roleTitle ?? textsFor(user.roles).roleLabel,
    email: user.email,
    fullName: user.fullName,
    isAdmin: isAdministrator(user),
    permissions: user.permissions,
    avatarUrl: user.avatarUrl,
  };
};
