/* eslint-disable no-console */
/* eslint-disable react/destructuring-assignment */
/* eslint-disable import/no-extraneous-dependencies */
import React, { AnchorHTMLAttributes, forwardRef } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { ThemeProvider } from 'styled-components';
import { Link, MemoryRouter } from 'react-router-dom';

// eslint-disable-next-line import/no-unresolved
import { IThemeNamespace } from '@xcritical/theme';

import Button, { buttonThemeNamespace, ButtonTheme } from '../src';

import { MasterCardIcon, ChevronDown, ChevronUp } from './Icons';

const appearances = [
  'default',
  'primary',
  'secondary',
  'success',
  'link',
  'warning',
  'danger',
  'info',
  'light',
  'dark',
];

const Table = (props: any) => (
  <div style={{ display: 'table', minWidth: '280px' }} {...props} />
);
const Row = (props: any) => <div style={{ display: 'table-row' }} {...props} />;
const Cell = (props: any) => (
  <div style={{ display: 'table-cell', padding: 4 }} {...props} />
);

function capitalize(str: string) {
  // eslint-disable-next-line @typescript-eslint/restrict-plus-operands
  return str.charAt(0).toUpperCase() + str.slice(1);
}

const theme: IThemeNamespace<ButtonTheme> = {
  [buttonThemeNamespace]: {
    fontSize: '15px',
    appearance: {
      pay: {
        prefixSpacing: 15,
        postfixSpacing: 15,
        background: 'linear-gradient(to top,  #337e29, #66a436)',
        color: '#fff',
        fontSize: '15px',
        paddingBottom: 0,
        paddingLeft: 0,
        paddingRight: 0,
        paddingTop: 0,
        hover: {
          background: 'linear-gradient(to top,  #66a436, #337e29)',
          color: '#fff',
        },
        active: {
          background: 'linear-gradient(to top,  #66a436, #337e29)',
          color: '#fff',
        },
        selected: {
          background: 'linear-gradient(to top,  #66a436, #337e29)',
          color: '#fff',
        },
        disabled: {
          background: 'linear-gradient(to top,  #66a436, #337e29)',
          color: '#fff',
        },
      },
      select: {
        borderColor: '#575857',
        background: 'linear-gradient(to top,  #474747, #383838)',
        color: '#fff',

        selected: {
          borderColor: '#62aaff',
          background: 'linear-gradient(to top,  #474747, #383838)',
        },
        hover: {
          borderColor: '#62aaff',
          background: 'linear-gradient(to top,  #474747, #383838)',
        },
        disabled: {
          background: 'linear-gradient(to top,  #66a436, #337e29)',
          color: '#fff',
        },
      },
      default: {
        fontWeight: 400,
        color: '#a7a7a7',
        background: '#575857',
        borderColor: 'transparent',
        boxShadow: '0 0 0 2px #62AAFF',
        hover: {
          color: '#a7a7a7',
          background: '#575857',
          borderColor: 'transparent',
          boxShadow: '0 0 0 2px #62AAFF',
        },
        active: {
          color: '#a7a7a7',
          background: '#575857',
          borderColor: 'transparent',
          boxShadow: '0 0 0 2px #62AAFF',
        },
        disabled: {
          color: '#a7a7a7',
          background: '#575857',
          borderColor: 'transparent',
        },
      },
      primary: {
        paddingBottom: '10px',
        paddingLeft: '10px',
        paddingRight: '10px',
        paddingTop: '10px',
        fontWeight: 600,
        color: '#fff',
        background: 'linear-gradient(to top, #337e29, #66a436)',
        borderColor: 'transparent',
        boxShadow: '0 0 0 2px #62AAFF',
        // default: {
        //   color: '#fff',
        //   background: 'linear-gradient(to top, #337e29, #66a436)',
        //   borderColor: 'transparent',
        //   boxShadow: '0 0 0 2px #62AAFF',
        // },
        hover: {
          color: '#fff',
          background: 'linear-gradient(to top, #337e29, #66a436)',
          borderColor: 'transparent',
          boxShadow: '0 0 0 2px #62AAFF',
        },
        focus: {
          boxShadow: '0 0 0 2px #62AAFF',
        },
        active: {
          color: '#fff',
          background: 'linear-gradient(to top, #337e29, #66a436)',
          borderColor: 'transparent',
          boxShadow: '0 0 0 2px #62AAFF',
        },
        disabled: {
          color: '#fff',
          background: 'linear-gradient(to top, #337e29, #66a436)',
          borderColor: 'transparent',
        },
      },
    },
  },
};

const RouterLink = forwardRef<
  HTMLAnchorElement,
  AnchorHTMLAttributes<HTMLAnchorElement>
>(({ href = '', children, ...rest }, ref) => (
  <Link {...rest} to={href} ref={ref}>
    {children}
  </Link>
));

const meta: Meta<typeof Button> = {
  component: Button,
};

export default meta;
type Story = StoryObj<typeof Button>;

export const Basic: Story = {
  name: 'Basic',
  args: {
    children: 'Button',
    disabled: false,
    ghost: false,
  },
};

export const Other: Story = {
  name: 'Other',
  render: () => (
    <Table>
      <Row>
        <Cell>
          <span>
            You need to click
            <Button onClick={() => console.log('clicking the Component')}>
              Pay
            </Button>
            button
          </span>
        </Cell>
      </Row>
    </Table>
  ),
};

export const AsLink: Story = {
  name: 'Link',
  render: () => (
    <Table>
      <Row>
        <Cell>
          <Button href="/ro" target="_blank">
            Pay
          </Button>
        </Cell>
      </Row>
      <Row>
        <Cell>
          <Button href="/ro" disabled target="_blank">
            Pay
          </Button>
        </Cell>
      </Row>
    </Table>
  ),
};

export const AsRouterLink: Story = {
  name: 'Router Link',
  render: () => (
    <ThemeProvider theme={{}}>
      <MemoryRouter>
        <Table>
          <Row>
            <Cell>
              <Button href="/ro" component={RouterLink}>
                Go to
              </Button>
            </Cell>
          </Row>
        </Table>
      </MemoryRouter>
    </ThemeProvider>
  ),
};

export const Themed: Story = {
  name: 'Themed',
  render: () => (
    <ThemeProvider theme={theme}>
      <Table>
        <Row>
          <Cell>
            <Button height="45px" appearance="primary" shouldFitContent>
              Pay
            </Button>
          </Cell>
        </Row>
        <Row>
          <Cell>
            <Button height="45px" appearance="pay" shouldFitContent selected>
              Pay
            </Button>
          </Cell>
        </Row>
        <Row>
          <Cell>
            <Button height="45px" appearance="pay" shouldFitContent disabled>
              Pay
            </Button>
          </Cell>
        </Row>
        <Row>
          <Cell>
            <Button
              postfix={<MasterCardIcon />}
              height="45px"
              appearance="pay"
              theme={theme}>
              Pay
            </Button>
          </Cell>
        </Row>
        <Row>
          <Cell>
            <Button
              postfix={<MasterCardIcon />}
              height="45px"
              appearance="pay"
              shouldFitContent
              theme={theme}>
              Pay
            </Button>
          </Cell>
        </Row>
        <Row>
          <Cell>
            <Button
              prefix={<MasterCardIcon />}
              height="45px"
              appearance="pay"
              textPosition="left"
              shouldFitContent
              theme={theme}>
              Pay
            </Button>
          </Cell>
        </Row>
        <Row>
          <Cell>
            <Button
              prefix={<MasterCardIcon />}
              postfix={<MasterCardIcon />}
              height="45px"
              appearance="pay"
              shouldFitContent
              theme={theme}>
              Pay
            </Button>
          </Cell>
        </Row>
      </Table>
    </ThemeProvider>
  ),
};

export const Apperance: Story = {
  name: 'Apperance',
  render: () => (
    <ThemeProvider theme={{}}>
      <Table>
        {appearances.map((a) => (
          <Row key={a}>
            <Cell>
              <Button appearance={a} key={`${a}`}>
                {capitalize(a)}
              </Button>
            </Cell>

            <Cell>
              <Button key={`${a}_disabled`} appearance={a} disabled>
                Disabled
              </Button>
            </Cell>
            <Cell>
              <Button key={`${a}_disabled_selected`} appearance={a} selected>
                Selected
              </Button>
            </Cell>
            <Cell>
              <Button appearance={a} ghost key={`${a}_ghost`}>
                {capitalize(a)}
              </Button>
            </Cell>

            <Cell>
              <Button appearance={a} ghost key={`${a}_ghost_disabled`} disabled>
                Disabled
              </Button>
            </Cell>
            <Cell>
              <Button appearance={a} ghost selected key={`${a}_ghost_selected`}>
                Selected
              </Button>
            </Cell>
          </Row>
        ))}
      </Table>
    </ThemeProvider>
  ),
};

export const Select: Story = {
  name: 'Select',
  render: () => (
    <ThemeProvider theme={theme}>
      <Table>
        <Row>
          <Cell>
            <Button
              appearance="select"
              shouldFitContent
              postfix={<ChevronDown />}>
              5536 91** **** 8402
            </Button>
          </Cell>
        </Row>
        <Row>
          <Cell>
            <Button
              appearance="select"
              shouldFitContent
              selected
              postfix={<ChevronUp />}>
              5536 91** **** 8402
            </Button>
          </Cell>
        </Row>
        <Row>
          <Cell>
            <Button
              prefix={<MasterCardIcon />}
              appearance="select"
              shouldFitContent
              textPosition="left"
              postfix={<ChevronDown />}>
              5536 91** **** 8402
            </Button>
          </Cell>
        </Row>
        <Row>
          <Cell>
            <Button
              prefix={<MasterCardIcon />}
              appearance="select"
              shouldFitContent
              selected
              textPosition="left"
              postfix={<ChevronUp />}>
              5536 91** **** 8402
            </Button>
          </Cell>
        </Row>
      </Table>
    </ThemeProvider>
  ),
};

export const RTLSupport: Story = {
  name: 'RTL Support',
  render: () => (
    <Table>
      <Row>
        <Cell>
          <Button isRTL height="45px" shouldFitContent>
            Pay
          </Button>
        </Cell>
      </Row>
      <Row>
        <Cell>
          <Button isRTL height="45px" shouldFitContent selected>
            Pay
          </Button>
        </Cell>
      </Row>
      <Row>
        <Cell>
          <Button isRTL height="45px" shouldFitContent disabled>
            Pay
          </Button>
        </Cell>
      </Row>
      <Row>
        <Cell>
          <Button isRTL postfix={<MasterCardIcon />} height="45px">
            Pay
          </Button>
        </Cell>
      </Row>
      <Row>
        <Cell>
          <Button
            isRTL
            postfix={<MasterCardIcon />}
            height="45px"
            shouldFitContent>
            Pay
          </Button>
        </Cell>
      </Row>
      <Row>
        <Cell>
          <Button
            isRTL
            prefix={<MasterCardIcon />}
            height="45px"
            textPosition="left"
            shouldFitContent>
            Pay
          </Button>
        </Cell>
      </Row>
      <Row>
        <Cell>
          <Button
            isRTL
            prefix={<MasterCardIcon />}
            postfix={<MasterCardIcon />}
            height="45px"
            shouldFitContent>
            Pay
          </Button>
        </Cell>
      </Row>
    </Table>
  ),
};

export const ClassNameAndPrefix: Story = {
  name: 'ClassName & Prefix',
  render: () => (
    <ThemeProvider theme={theme}>
      <Table>
        <Row>
          <Cell>
            <Button
              height="45px"
              appearance="primary"
              shouldFitContent
              className="at-button-root"
              classNamePrefix="at-button">
              Pay
            </Button>
          </Cell>
        </Row>
        <Row>
          <Cell>
            <Button
              height="45px"
              appearance="pay"
              shouldFitContent
              selected
              className="at-button-root"
              classNamePrefix="at-button">
              Pay
            </Button>
          </Cell>
        </Row>
        <Row>
          <Cell>
            <Button
              height="45px"
              appearance="pay"
              shouldFitContent
              disabled
              className="at-button-root"
              classNamePrefix="at-button">
              Pay
            </Button>
          </Cell>
        </Row>
        <Row>
          <Cell>
            <Button
              postfix={<MasterCardIcon />}
              height="45px"
              appearance="pay"
              theme={theme}
              className="at-button-root"
              classNamePrefix="at-button">
              Pay
            </Button>
          </Cell>
        </Row>
        <Row>
          <Cell>
            <Button
              postfix={<MasterCardIcon />}
              height="45px"
              appearance="pay"
              shouldFitContent
              theme={theme}
              className="at-button-root"
              classNamePrefix="at-button">
              Pay
            </Button>
          </Cell>
        </Row>
        <Row>
          <Cell>
            <Button
              prefix={<MasterCardIcon />}
              height="45px"
              appearance="pay"
              textPosition="left"
              shouldFitContent
              theme={theme}
              className="at-button-root"
              classNamePrefix="at-button">
              Pay
            </Button>
          </Cell>
        </Row>
        <Row>
          <Cell>
            <Button
              prefix={<MasterCardIcon />}
              postfix={<MasterCardIcon />}
              height="45px"
              appearance="pay"
              shouldFitContent
              theme={theme}
              className="at-button-root"
              classNamePrefix="at-button">
              Pay
            </Button>
          </Cell>
        </Row>
      </Table>
    </ThemeProvider>
  ),
};

export const WithTestId: Story = {
  name: 'With data-testid',
  render: () => <Button data-testid="button-example">Button</Button>,
};
