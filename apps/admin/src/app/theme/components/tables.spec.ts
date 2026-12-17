import { createTheme, type Theme } from '@mui/material/styles';
import { describe, expect, it } from 'vitest';

import { adminTableComponents, dynamicRowCell } from './tables';

describe('adminTableComponents', () => {
  it('caps every table to the window height and pins its header', () => {
    const container = adminTableComponents.MuiTableContainer.styleOverrides.root;

    expect(container).toMatchObject({ maxHeight: 'calc(100dvh - 140px)', overflow: 'auto' });
    expect(adminTableComponents.MuiDataGrid.styleOverrides.root).toBeTypeOf('function');
  });

  it('centres the content of auto-height rows vertically, as in fixed rows', () => {
    // The override reads only the theme; the grid's own props do not matter here.
    const rootStyles = adminTableComponents.MuiDataGrid.styleOverrides.root as unknown as (props: {
      theme: Theme;
    }) => Record<string, unknown>;
    const root = rootStyles({ theme: createTheme() });

    expect(root[dynamicRowCell]).toEqual({
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
    });
  });
});
