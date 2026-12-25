import React, { Children, PropsWithChildren } from 'react';

import { StyledButtonGroup } from './styled';
import { IButtonGroup } from './interfaces';

export const ButtonGroup: React.FC<IButtonGroup & PropsWithChildren> = ({
  children,
  theme,
  className,
  'data-testid': dataTestId,
}) => {
  const renderButtons = (): React.ReactNode => {
    if (!dataTestId) {
      return children;
    }

    return Children.toArray(children).map((child, index) => {
      if (!React.isValidElement(child) || child.type === React.Fragment) {
        return child;
      }

      const button = child as React.ReactElement<Record<string, any>>;

      return React.cloneElement(button, {
        'data-testid':
          button.props['data-testid'] ?? `${dataTestId}__button-${index}`,
      });
    });
  };

  return (
    <StyledButtonGroup
      className={className}
      data-testid={dataTestId}
      theme={theme}>
      {renderButtons()}
    </StyledButtonGroup>
  );
};
