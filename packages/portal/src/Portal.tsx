import { createPortal } from 'react-dom';

import { usePortal } from './utils';
import { IPortalProps } from './interfaces';

const Portal = ({
  id,
  zIndex,
  children,
  className,
  'data-testid': dataTestId,
}: IPortalProps) => {
  const target = usePortal(id, zIndex, className, dataTestId);

  return createPortal(children, target);
};

export default Portal;
