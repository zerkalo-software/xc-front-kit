import React from 'react';
import { ToastContainer } from 'react-toastify';

import { CloseButton } from './CloseButton';
import { INotificationContainer } from './interfaces';

export const NotificationContainer: React.FC<INotificationContainer> = ({
  className,
  classNamePrefix,
  'data-testid': dataTestId,
  // our styles, not the 'light' | 'dark' | 'colored' theme of react-toastify
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  theme: _theme,
  ...rest
}) => (
  <div className={className} data-testid={dataTestId}>
    <ToastContainer
      className={classNamePrefix && `${classNamePrefix}__container`}
      closeButton={CloseButton}
      icon={false}
      {...rest}
    />
  </div>
);
