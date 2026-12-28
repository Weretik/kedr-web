import { lazy } from 'react';

import type { OneCEmployeeWithEmail } from '@admin/one-c-employees/model';
import type { ComponentType } from 'react';
import type { RouteObject } from 'react-router-dom';

const OneCEmployeesPage = lazy(() => import('./pages/one-c-employees-page'));

export interface CreateUserPanelProps {
  employee: OneCEmployeeWithEmail;
  onClose: () => void;
  /** Receives the notice to show, such as «Користувача … створено.». */
  onCreated: (notice: string) => void;
}

/** What the page takes from the users domain through the app. */
export interface OneCEmployeesRouteOptions {
  /** Emails of the admin users; null for a role that may not add a user. */
  useUserEmails: () => readonly string[] | null;
  CreateUserPanel: ComponentType<CreateUserPanelProps>;
}

export function createOneCEmployeesRoutes({
  useUserEmails,
  CreateUserPanel,
}: OneCEmployeesRouteOptions): RouteObject[] {
  function OneCEmployeesRoute() {
    return <OneCEmployeesPage CreateUserPanel={CreateUserPanel} userEmails={useUserEmails()} />;
  }

  return [{ path: 'one-c-employees', element: <OneCEmployeesRoute /> }];
}
