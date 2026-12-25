import React from 'react';

import { ITotalsProps } from './interfaces';
import { StyledTotals } from './styles';

export const Totals = React.memo<ITotalsProps>(
  ({ currentPage, pageSize, total, className, 'data-testid': dataTestId }) => {
    const from = (currentPage - 1) * pageSize + 1;
    const to = currentPage * pageSize;

    return (
      <StyledTotals className={className} data-testid={dataTestId}>
        {`${from} - ${to > total ? total : to} of ${total}`}
      </StyledTotals>
    );
  }
);
