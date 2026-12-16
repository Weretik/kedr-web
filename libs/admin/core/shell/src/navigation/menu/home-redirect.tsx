import { Navigate } from 'react-router-dom';

import { firstAllowedPath } from './first-allowed-path';
import { ErrorScreen } from '../../error-pages/error-screen';
import { useAdminShellUser } from '../../providers/admin-shell-session-provider';

/** The admin root: the first page the signed-in role may view. */
export function HomeRedirect() {
  const user = useAdminShellUser();
  const path = user ? firstAllowedPath(user.permissions) : null;
  if (path) return <Navigate replace to={path} />;
  return (
    <ErrorScreen
      actions={null}
      code="403"
      description="Адміністратор ще не відкрив вашій ролі жодного розділу."
      title="Немає доступних розділів"
    />
  );
}
