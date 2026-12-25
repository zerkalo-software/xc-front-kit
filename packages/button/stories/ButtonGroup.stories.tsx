/* eslint-disable import/no-extraneous-dependencies */
import React, { AnchorHTMLAttributes, forwardRef } from 'react';
import styled, { ThemeProvider } from 'styled-components';
import type { Meta, StoryObj } from '@storybook/react';
import { Link, MemoryRouter } from 'react-router-dom';

import { colors } from '@xcritical/theme';

import Button, {
  ButtonGroup,
  buttonGroupThemeNamespace,
  buttonThemeNamespace,
} from '../src';

const buttonTheme = {
  appearance: {
    pagination: {
      borderColor: colors.PRIMARY,
      disabled: {
        borderColor: colors.PRIMARY,
      },
      selected: {
        borderColor: colors.PRIMARY,
      },
    },
  },
};

const themeWithButton = {
  [buttonThemeNamespace]: buttonTheme,
};

const complexTheme = {
  [buttonThemeNamespace]: buttonTheme,
  [buttonGroupThemeNamespace]: {
    borderRadius: '0',
  },
};

const specificButtonGroupTheme = {
  [buttonGroupThemeNamespace]: {
    borderRadius: '15px',
    boxShadow: '0 0 5px rgba(0, 0, 0, 0.3)',
  },
};

const Wrapper = styled.div`
  margin-bottom: 15px;
`;

const ThirdPageLink = forwardRef<
  HTMLAnchorElement,
  AnchorHTMLAttributes<HTMLAnchorElement>
>(({ children, className }, ref) => (
  <Link ref={ref} className={className} to="/3">
    {children}
  </Link>
));

const meta: Meta<typeof ButtonGroup> = {
  component: ButtonGroup,
};

export default meta;
type Story = StoryObj<typeof ButtonGroup>;

export const OneButton: Story = {
  name: 'One button',
  render: () => (
    <ThemeProvider theme={themeWithButton}>
      <ButtonGroup className="at-button-group">
        <Button appearance="pagination">1</Button>
      </ButtonGroup>
    </ThemeProvider>
  ),
};

export const TwoButtons: Story = {
  name: 'Two buttons (with states)',
  render: () => (
    <ThemeProvider theme={themeWithButton}>
      <ButtonGroup>
        <Button appearance="pagination" disabled>
          1
        </Button>
        <Button appearance="pagination" selected>
          2
        </Button>
      </ButtonGroup>
    </ThemeProvider>
  ),
};

export const ThreeButtons: Story = {
  name: 'Three buttons (with links)',
  render: () => (
    <MemoryRouter>
      <ThemeProvider theme={themeWithButton}>
        <ButtonGroup>
          <Button appearance="pagination">1</Button>
          <Button appearance="pagination" href="/2">
            2
          </Button>
          <Button appearance="pagination" component={ThirdPageLink}>
            3
          </Button>
        </ButtonGroup>
      </ThemeProvider>
    </MemoryRouter>
  ),
};

export const Themed: Story = {
  name: 'Themed',
  render: () => (
    <ThemeProvider theme={complexTheme}>
      <Wrapper>
        <ButtonGroup>
          <Button appearance="pagination">1</Button>
          <Button appearance="pagination">2</Button>
          <Button appearance="pagination">3</Button>
        </ButtonGroup>
      </Wrapper>
      <Wrapper>
        <ButtonGroup theme={specificButtonGroupTheme}>
          <Button appearance="pagination">1</Button>
          <Button appearance="pagination">2</Button>
          <Button appearance="pagination">3</Button>
        </ButtonGroup>
      </Wrapper>
    </ThemeProvider>
  ),
};

export const WithTestId: Story = {
  name: 'With data-testid',
  render: () => (
    <ButtonGroup data-testid="button-group-example">
      <Button>1</Button>
      <Button data-testid="button-group-own-id">2</Button>
    </ButtonGroup>
  ),
};
