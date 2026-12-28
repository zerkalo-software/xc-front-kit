import React, { useCallback } from 'react';
import { withTheme } from 'styled-components';

import { ICheckboxProps } from './interfaces';
import {
  CheckboxLabel,
  CheckboxWrapper,
  LabelWrapper,
  DefaultCheckbox,
  Checkbox as StyledCheckbox,
  HiddenCheckbox,
} from './styled/index';

export const PureCheckbox: React.FC<ICheckboxProps> = ({
  appearance = 'default',
  baseAppearance = 'default',
  type = 'checkbox',
  checked = false,
  disabled = false,
  label,
  checkIcon,
  onChange,
  className,
  classNamePrefix,
  'data-testid': dataTestId,
}) => {
  const handleInputChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      onChange?.(e.target.checked, e);
    },
    [onChange]
  );

  const handleClick = useCallback((e: React.MouseEvent): void => {
    e.stopPropagation();
  }, []);

  return (
    <CheckboxLabel
      className={className}
      data-testid={dataTestId}
      appearance={appearance}
      baseAppearance={baseAppearance}
      disabled={disabled}
      onClick={handleClick}>
      <HiddenCheckbox
        className={classNamePrefix && `${classNamePrefix}_hidden`}
        data-testid={dataTestId && `${dataTestId}__input`}
        type={type}
        checked={checked}
        disabled={disabled}
        onClick={handleClick}
        onChange={handleInputChange}
      />
      <CheckboxWrapper
        className={classNamePrefix && `${classNamePrefix}__wrapper`}
        data-testid={dataTestId && `${dataTestId}__wrapper`}
        appearance={appearance}
        baseAppearance={baseAppearance}
        type={type}>
        {checkIcon ? (
          <StyledCheckbox
            className={classNamePrefix && `${classNamePrefix}_styled`}
            data-testid={dataTestId && `${dataTestId}__icon`}
            appearance={appearance}
            baseAppearance={baseAppearance}>
            {checked && checkIcon}
          </StyledCheckbox>
        ) : (
          <DefaultCheckbox
            className={classNamePrefix && `${classNamePrefix}_default`}
            data-testid={dataTestId && `${dataTestId}__icon`}
            appearance={appearance}
            baseAppearance={baseAppearance}
            checked={checked}
            type={type}
          />
        )}
      </CheckboxWrapper>
      {label && (
        <LabelWrapper
          className={classNamePrefix && `${classNamePrefix}__label-wrapper`}
          data-testid={dataTestId && `${dataTestId}__label`}
          appearance={appearance}
          baseAppearance={baseAppearance}>
          {label}
        </LabelWrapper>
      )}
    </CheckboxLabel>
  );
};

export const Checkbox: React.FC<ICheckboxProps> = React.memo(
  withTheme(PureCheckbox)
);
