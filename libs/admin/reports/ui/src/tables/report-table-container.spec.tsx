import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { ReportTableContainer, reportTableMaxHeight } from './report-table-container';

describe('ReportTableContainer', () => {
  it('limits the table height so it scrolls inside, never the page', () => {
    const { container } = render(
      <ReportTableContainer>
        <table />
      </ReportTableContainer>,
    );

    expect(container.querySelector('.MuiTableContainer-root')).toBeTruthy();
    expect(reportTableMaxHeight).toContain('480px');
  });
});
