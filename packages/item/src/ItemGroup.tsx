import React, { Children, FunctionComponent } from 'react';

import { IItemGroupProps } from './interfaces';

const { toArray } = Children;

const ItemGroup: FunctionComponent<IItemGroupProps> = ({
  divided = false,
  children,
  appearance,
  baseAppearance,
  className,
  'data-testid': dataTestId,
}: IItemGroupProps) => {
  const renderAllItems = (): React.ReactElement | React.ReactElement[] => {
    const allNonEmptyItems = toArray(children);

    return allNonEmptyItems.map((child: any, index) =>
      React.cloneElement(child, {
        ...(divided && index < allNonEmptyItems.length - 1
          ? { divided: true }
          : {}),
        ...(appearance ? { appearance } : {}),
        ...(baseAppearance ? { baseAppearance } : {}),
        ...(dataTestId && !child.props['data-testid']
          ? { 'data-testid': `${dataTestId}__item-${index}` }
          : {}),
      })
    );
  };

  return (
    <div className={className} data-testid={dataTestId}>
      {renderAllItems()}
    </div>
  );
};

export { ItemGroup };
