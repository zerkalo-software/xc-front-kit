import React from 'react';
import { ToastContainerProps } from 'react-toastify';

// react-toastify does not export the type of these props
type CloseButtonProps = Parameters<
  Extract<ToastContainerProps['closeButton'], (props: any) => React.ReactNode>
>[0];

/** Keeps the markup of react-toastify 5, so close buttons can be styled by toast type. */
export const CloseButton = ({
  closeToast,
  type,
  ariaLabel = 'close',
}: CloseButtonProps): React.ReactElement => (
  <button
    className={`Toastify__close-button Toastify__close-button--${type}`}
    type="button"
    onClick={(e) => {
      e.stopPropagation();
      closeToast(e);
    }}
    aria-label={ariaLabel}>
    ✖︎
  </button>
);
