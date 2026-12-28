/* eslint-disable import/no-unresolved */
/* eslint-disable import/no-extraneous-dependencies */
import React, { useState } from 'react';
import { MdiReactIconComponentType } from 'mdi-react';
import type { Meta, StoryObj } from '@storybook/react';
import styled, { ThemeProvider, createGlobalStyle } from 'styled-components';
import { NavLink, MemoryRouter, Routes, Route } from 'react-router-dom';

import { IThemeNamespace } from '@xcritical/theme';

import Sidebar, { sidebarThemeNamespace } from '../src';

import { routerConfig } from './routerConfig';

const GlobalStyle = createGlobalStyle`
  html,
  body {
    height: 100%;
    margin: 0;
  }

  html {
    box-sizing: border-box;
  }

  *,
  *:before,
  *:after {
    box-sizing: inherit;
  }
`;

const list: any = (n: number) => (
  <div>
    <ul style={{ listStyleType: 'none' }}>
      {new Array(n)
        .fill(true)
        .map((_el, i) => `This is list item number ${i}`)
        .map((el) => (
          <li key={el} style={{ padding: '10px 10px 10px 10px' }}>
            {el}
          </li>
        ))}
    </ul>
  </div>
);

const SidebarNavigate = styled.div`
  padding-bottom: 60px;
  flex-grow: 1;
  flex-shrink: 1;

  a {
    position: relative;
    display: block;
    text-align: center;
    margin-bottom: 15px;
    padding: 5px 0;
    fill: white;
  }

  a:hover {
    ::before {
      content: ' ';
      height: 100%;
      width: 2px;
      position: absolute;
      background-color: blue;
      left: 0;
    }
  }

  &__item_active::before {
    content: ' ';
    height: 100%;
    width: 2px;
    position: absolute;
    background-color: blue;
    left: 0;
  }

  svg {
    display: inline-block;
    fill: white;
    margin: 5px 0;
  }

  span {
    font-size: 13px;
    font-weight: 500;
    color: white;
    display: block;
  }
`;

const NavPanelWrapper = styled.div`
  background-color: #31394c;
  min-height: 100%;
`;

const NavPanelContent = styled.div`
  display: flex;
  flex-direction: column;
  padding-bottom: 20px;
`;

const NavPanelLogo = styled.div`
  height: 90px;
  width: 90px;
  display: flex;
  align-items: center;
  justify-content: center;
`;

interface IRouterConfig {
  path: string;
  title: string;
  Icon: MdiReactIconComponentType;
}

const NavPanel: React.FC = () => (
  <NavPanelWrapper>
    <NavPanelContent>
      <NavPanelLogo>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="#FD5200"
          height="50"
          viewBox="0 0 83.93 83.37">
          <title>XCritical_logo_Mini</title>
          <path
            className="cls-1"
            d="M123.38,42.47a24.86,24.86,0,0,0-4.61-7.78L107.16,53,125.6,82.33a20.18,20.18,0,0,0-2.22-39.86"
            transform="translate(-57.78 -12.53)"
          />
          <path
            className="cls-1"
            d="M80.52,34.92a24.85,24.85,0,0,0-4.41,7.55A20.18,20.18,0,0,0,73.9,82.34L92.11,53.48Z"
            transform="translate(-57.78 -12.53)"
          />
          <path
            className="cls-1"
            d="M93.28,31.37l6.46,11.76,8.79-15.6a25.09,25.09,0,0,0-8.79-1.64,24.56,24.56,0,0,0-5.66.67l-11.27-14Z"
            transform="translate(-57.78 -12.53)"
          />
          <polygon
            className="cls-1"
            points="52.38 70.27 52.42 70.27 41.96 51.51 30.9 70.27 48.29 70.27 59.56 83.37 52.38 70.27"
          />
        </svg>
      </NavPanelLogo>
      <SidebarNavigate>
        {routerConfig.map(({ path, title, Icon }: IRouterConfig) => (
          <NavLink to={path} end key={path}>
            <Icon />
            <span>{title}</span>
          </NavLink>
        ))}
      </SidebarNavigate>
    </NavPanelContent>
  </NavPanelWrapper>
);

const theme: IThemeNamespace = {
  [sidebarThemeNamespace]: {
    minWidth: 20,
    maxWidth: 400,
    childContainer: {
      backgroundColor: 'lightblue',
    },
    separator: {
      backgroundColor: '#0078FF',
      width: '2px',
      height: '100%',
    },
  },
};

const rightTheme: IThemeNamespace = {
  [sidebarThemeNamespace]: {
    minWidth: 20,
    maxWidth: 400,
    childContainer: {
      backgroundColor: 'lightblue',
    },
    separator: {
      right: '0',
      width: '2px',
      height: '100%',
      backgroundColor: '#0078FF',
    },
    responsiveContainer: {
      backgroundColor: 'lightblue',
      minHeight: '100vh',
      display: 'flex',
    },
  },
};

const propsTheme: IThemeNamespace = {
  [sidebarThemeNamespace]: {
    color: 'indigo',
    minWidth: 60,
    maxWidth: 400,
    leftWidth: 90,
    navContainer: {
      backgroundColor: 'red',
    },
    childContainer: {
      backgroundColor: 'pink',
    },
    separator: {
      backgroundColor: 'rgb(150,0,0)',
    },
  },
};

const props = {
  navComponent: <NavPanel />,
  withArrow: true,
  minWidth: 200,
  maxWidth: 500,
};

const Pages: React.FC = () => (
  <Routes>
    {routerConfig.map(({ path, component: Page }) => (
      <Route key={path} path={path} element={<Page />} />
    ))}
  </Routes>
);

const SessionStorageSidebar: React.FC = () => {
  const sSParams = sessionStorage.getItem('sidebar-params');
  const [params, setParams] = useState(
    sSParams
      ? JSON.parse(sSParams)
      : {
          collapsed: false,
          width: 300,
        }
  );

  const onChangeState = (newParams) => {
    sessionStorage.setItem('sidebar-params', JSON.stringify(newParams));
    setParams(newParams);
  };

  return (
    <MemoryRouter>
      <GlobalStyle />
      <Sidebar
        {...props}
        collapsed={params.collapsed}
        width={params.width}
        onChangeState={onChangeState}
        theme={propsTheme}>
        {list(100)}
      </Sidebar>
      <Pages />
    </MemoryRouter>
  );
};

const meta: Meta<typeof Sidebar> = {
  component: Sidebar,
};

export default meta;
type Story = StoryObj<typeof Sidebar>;

export const Basic: Story = {
  name: 'Basic',
  render: () => (
    <MemoryRouter>
      <GlobalStyle />
      <Sidebar
        {...props}
        className="at-sidebar-root"
        classNamePrefix="at-sidebar">
        {list(100)}
      </Sidebar>
      <Pages />
    </MemoryRouter>
  ),
};

export const OnlyLeftPanel: Story = {
  name: 'Only left panel',
  render: () => (
    <MemoryRouter>
      <GlobalStyle />
      <Sidebar {...props} />
      <Pages />
    </MemoryRouter>
  ),
};

export const RightPosition: Story = {
  name: 'Right position',
  render: () => (
    <ThemeProvider theme={rightTheme}>
      <MemoryRouter>
        <GlobalStyle />
        <Sidebar {...props} isRTL>
          {list(100)}
        </Sidebar>
        <Pages />
      </MemoryRouter>
    </ThemeProvider>
  ),
};

export const WithThemeProvider: Story = {
  name: 'With theme provider',
  render: () => (
    <ThemeProvider theme={theme}>
      <GlobalStyle />
      <MemoryRouter>
        <Sidebar {...props}>{list(100)}</Sidebar>
        <Pages />
      </MemoryRouter>
    </ThemeProvider>
  ),
};

export const ThemeInProps: Story = {
  name: 'Theme in props',
  render: () => (
    <ThemeProvider theme={theme}>
      <GlobalStyle />
      <MemoryRouter>
        <Sidebar {...props} theme={propsTheme}>
          {list(100)}
        </Sidebar>
        <Pages />
      </MemoryRouter>
    </ThemeProvider>
  ),
};

export const WithCallback: Story = {
  name: 'With callback(save to sessionStorage)',
  render: () => <SessionStorageSidebar />,
};

export const WithTestId: Story = {
  name: 'With data-testid',
  render: () => (
    <ThemeProvider theme={theme}>
      <Sidebar data-testid="sidebar-example">{list(100)}</Sidebar>
    </ThemeProvider>
  ),
};
