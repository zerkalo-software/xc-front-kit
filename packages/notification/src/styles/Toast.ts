import { css, CSSObject, RuleSet } from 'styled-components';

export const Toast = (toastStyles: CSSObject): RuleSet => css`
  .Toastify__toast {
    ${toastStyles}
  }

  .Toastify__toast {
    touch-action: none;
  }

  /* react-toastify removes a toast when its exit animation ends */
  .Toastify--animate {
    animation-fill-mode: both;
    animation-duration: 750ms;
  }

  .Toastify__toast--rtl {
    direction: rtl;
  }

  @media only screen and (max-width: 480px) {
    .Toastify__toast {
      margin-bottom: 0;
    }
  }
`;
