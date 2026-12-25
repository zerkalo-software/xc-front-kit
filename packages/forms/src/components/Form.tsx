import React, { useCallback, useEffect } from 'react';
import { isNil, isObject } from 'utilitify';

import { IFormProps } from '../interfaces';

import { FormProvider } from './FormContext';

export const PureForm: React.FC<IFormProps> = ({
  name,
  children,
  namespace,
  className,
  'data-testid': dataTestId,
  ...otherProps
}) => {
  const fieldNames: string[] = [];

  const findChildPropName = useCallback(
    (child: React.ReactElement<any>): void => {
      if (!isNil(child) && child.props) {
        Object.keys(child.props).forEach((key) => {
          const currentChildValue = child.props[key];

          if (key === 'children') {
            if (Array.isArray(currentChildValue)) {
              React.Children.forEach(currentChildValue, findChildPropName);
            } else if (isObject(currentChildValue)) {
              findChildPropName(currentChildValue as React.ReactElement<any>);
            }
          } else if (key === 'name') {
            fieldNames.push(currentChildValue);
          }
        });
      }
    },
    []
  );

  const $className = `xc-field-${name}${namespace ? `-${namespace}` : ''} ${
    className ?? ''
  }`;

  useEffect(() => {
    React.Children.forEach(children, findChildPropName);
  }, [children, findChildPropName]);

  return (
    <form
      className={$className}
      name={name}
      data-testid={dataTestId}
      {...otherProps}>
      <FormProvider
        value={{
          formName: name,
          fields: fieldNames,
          namespace,
          formTestId: dataTestId,
        }}>
        {children}
      </FormProvider>
    </form>
  );
};

export default PureForm;
