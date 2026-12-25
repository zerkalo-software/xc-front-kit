import React from 'react';

import Input from '@xcritical/input';

import { ISelectedFilterComponent } from '../../interfaces';
import { ValidationError } from '../styled';

export const FilterValueElement: React.FC<ISelectedFilterComponent> =
  React.memo(
    ({
      currentFilter,
      filterData: { condition = '', value = '' } = {},
      validationError,
      onChange,
      tagConditionsRef,
      classNamePrefix,
      'data-testid': dataTestId,
    }) =>
      currentFilter?.Element ? (
        currentFilter.Element(
          value,
          onChange,
          condition,
          validationError,
          tagConditionsRef
        )
      ) : (
        <>
          <Input
            data-testid={dataTestId && `${dataTestId}__input`}
            shouldFitContainer
            value={value || ''}
            disabled={!condition}
            invalid={!!validationError}
            onChange={onChange}
          />
          {validationError && (
            <ValidationError
              className={
                classNamePrefix && `${classNamePrefix}__validation-error`
              }
              data-testid={dataTestId && `${dataTestId}__validation-error`}>
              {validationError}
            </ValidationError>
          )}
        </>
      )
  );
