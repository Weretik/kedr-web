import { createTheme } from '@mui/material/styles';
import { describe, expect, it } from 'vitest';

import { typographyPathColor } from './baseline-and-feedback';

const theme = createTheme({ palette: { error: { main: '#B42318' } } });

describe('typographyPathColor', () => {
  it('resolves a palette path such as error.main or text.secondary', () => {
    expect(typographyPathColor(theme, 'error.main')).toEqual({ color: '#B42318' });
    expect(typographyPathColor(theme, 'text.secondary')).toEqual({
      color: theme.palette.text.secondary,
    });
  });

  it('leaves palette names and unknown paths to MUI', () => {
    expect(typographyPathColor(theme, 'error')).toEqual({});
    expect(typographyPathColor(theme, 'nothing.here')).toEqual({});
    expect(typographyPathColor(theme, undefined)).toEqual({});
  });
});
