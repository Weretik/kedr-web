import { createTheme, type Theme } from '@mui/material/styles';
import { describe, expect, it } from 'vitest';

import { adminTableComponents, dynamicRowCell } from './tables';

describe('adminTableComponents', () => {
  it('caps every table to the window height and pins its header', () => {
    const container = adminTableComponents.MuiTableContainer.styleOverrides.root;

    expect(container).toMatchObject({ maxHeight: 'calc(100dvh - 140px)', overflow: 'auto' });
    expect(adminTableComponents.MuiDataGrid.styleOverrides.root).toBeTypeOf('function');
  });

  it('centres auto-height rows vertically and keeps the buttons of a cell in one line', () => {
    // The override reads only the theme; the grid's own props do not matter here.
    const rootStyles = adminTableComponents.MuiDataGrid.styleOverrides.root as unknown as (props: {
      theme: Theme;
    }) => Record<string, unknown>;
    const root = rootStyles({ theme: createTheme() });

    // A column flex box would stack the buttons of «Дії» and stretch them to the full cell width.
    expect(root[dynamicRowCell]).toEqual({ alignContent: 'center', display: 'block' });
  });
});
