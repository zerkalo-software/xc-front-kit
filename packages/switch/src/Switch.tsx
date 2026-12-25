import React, { useCallback } from 'react';
import { withTheme } from 'styled-components';

import {
  SwitchContainer,
  SwitchLabel,
  SwitchLabelText,
  SwitchHandle,
  SwitchHiddenCheckbox,
} from './styled';
import { ISwitchProps } from './interfaces';

const PureSwitch: React.FC<ISwitchProps> = ({
  id,
  name,
  onChange,
  label,
  labelPosition = 'right',
  checked = false,
  disabled = false,
  appearance = 'default',
  baseAppearance = 'default',
  className,
  classNamePrefix,
  'data-testid': dataTestId,
}) => {
  const handleInputChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      onChange(e.target.checked, e);
    },
    [onChange]
  );

  return (
    <SwitchLabel
      className={className}
      data-testid={dataTestId}
      disabled={disabled}
      appearance={appearance}
      baseAppearance={baseAppearance}
      labelPosition={labelPosition}>
      <SwitchHiddenCheckbox
        className={classNamePrefix && `${classNamePrefix}__checkbox-hidden`}
        data-testid={dataTestId && `${dataTestId}__input`}
        type="checkbox"
        id={id ?? name ?? ''}
        name={name ?? label ?? ''}
        checked={checked}
        disabled={disabled}
        onChange={handleInputChange}
      />

      <SwitchContainer
        className={classNamePrefix && `${classNamePrefix}__container`}
        data-testid={dataTestId && `${dataTestId}__container`}
        disabled={disabled}
        checked={checked}
        appearance={appearance}
        baseAppearance={baseAppearance}>
        <SwitchHandle
          className={classNamePrefix && `${classNamePrefix}__handle`}
          data-testid={dataTestId && `${dataTestId}__handle`}
          checked={checked}
          appearance={appearance}
          baseAppearance={baseAppearance}
        />
      </SwitchContainer>

      {label && (
        <SwitchLabelText
          className={classNamePrefix && `${classNamePrefix}__label-text`}
          data-testid={dataTestId && `${dataTestId}__label`}
          labelPosition={labelPosition}
          appearance={appearance}
          baseAppearance={baseAppearance}>
          {label}
        </SwitchLabelText>
      )}
    </SwitchLabel>
  );
};

export const Switch = React.memo(withTheme(PureSwitch));
