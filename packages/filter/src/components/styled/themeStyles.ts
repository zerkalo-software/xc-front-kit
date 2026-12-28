import { CSSObject, DefaultTheme } from 'styled-components';

import { IFilterTheme } from '../../interfaces';

type FilterStyleKey = Exclude<
  keyof IFilterTheme,
  'tagConditionSelectZIndex' | 'dropdownBlanketZIndex' | 'popover'
>;

/** Styles of one filter part. `CompactFilter` puts the filter theme in `ThemeProvider`. */
export const themeStyles =
  (key: FilterStyleKey) =>
  ({ theme }: { theme: DefaultTheme }) =>
    (theme as IFilterTheme)[key] as CSSObject | undefined;
