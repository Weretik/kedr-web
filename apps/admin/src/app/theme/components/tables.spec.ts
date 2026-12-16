import { createTheme } from '@mui/material/styles';
import { describe, expect, it } from 'vitest';

import { adminTableComponents, dynamicRowCell } from './tables';

describe('adminTableComponents', () => {
  it('caps every table to the window height and pins its header', () => {
    const container = adminTableComponents.MuiTableContainer.styleOverrides.root;

    expect(container).toMatchObject({ maxHeight: 'calc(100dvh - 140px)', overflow: 'auto' });
    expect(adminTableComponents.MuiDataGrid.styleOverrides.root).toBeTypeOf('function');
  });

  it('centres the content of auto-height rows vertically, as in fixed rows', () => {
    const root = adminTableComponents.MuiDataGrid.styleOverrides.root({ theme: createTheme() });

    expect(root[dynamicRowCell]).toEqual({
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
    });
  });
});
