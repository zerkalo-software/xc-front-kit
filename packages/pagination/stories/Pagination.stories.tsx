/* eslint-disable import/no-extraneous-dependencies */
import React, { useState } from 'react';
import { ThemeProvider } from 'styled-components';
import type { Meta, StoryObj } from '@storybook/react';

import { colors } from '@xcritical/theme';

import {
  IPagination,
  Pagination as PaginationWithTheme,
  paginationThemeNamespace,
} from '../src';

// The types of `withTheme` in styled-components 6.1 lose the component props.
// Remove this cast after upgrading styled-components.
const Pagination = PaginationWithTheme as unknown as React.FC<IPagination>;

const theme = {
  [paginationThemeNamespace]: {
    wrapper: {
      padding: '20px',
      border: `1px solid ${colors.PURPLE}`,
      borderRadius: '5px',
    },
    buttonGroup: {
      borderRadius: '10px',
    },
    button: {
      borderColor: colors.ORCHID,
      selected: {
        borderColor: colors.ORCHID,
        color: `${colors.ORCHID} !important`,
      },
      active: {
        borderColor: colors.ORCHID,
        color: colors.ORCHID,
      },
    },
    select: {
      button: {
        borderRadius: '10px',
        borderColor: colors.ORCHID,
        hover: {
          borderColor: colors.ORCHID,
        },
      },
    },
  },
};

const StatefulPagination: React.FC<
  Omit<IPagination, 'currentPage' | 'onChangePage' | 'onChangePageSize'>
> = ({ pageSize: initialPageSize = 25, ...props }) => {
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(initialPageSize);

  return (
    <Pagination
      {...props}
      currentPage={currentPage}
      pageSize={pageSize}
      onChangePage={setCurrentPage}
      onChangePageSize={(newPage, newPageSize) => {
        setCurrentPage(newPage);
        setPageSize(newPageSize);
      }}
    />
  );
};

const meta: Meta<typeof Pagination> = {
  component: Pagination,
};

export default meta;
type Story = StoryObj<typeof Pagination>;

export const Default: Story = {
  name: 'Default',
  render: () => (
    <StatefulPagination
      total={200}
      visibleRange={3}
      className="at-pagination-root"
      classNamePrefix="at-pagination"
    />
  ),
};

export const WithoutSizeChanger: Story = {
  name: 'Without size changer',
  render: () => (
    <StatefulPagination total={150} visibleRange={3} showSizeChanger={false} />
  ),
};

export const WithCustomPageSizeOptions: Story = {
  name: 'With custom page size options',
  render: () => (
    <StatefulPagination
      total={70}
      visibleRange={3}
      pageSize={10}
      pageSizeOptions={[10, 20, 30]}
    />
  ),
};

export const WithVisibleRange: Story = {
  name: 'With visible range (5)',
  render: () => (
    <StatefulPagination
      total={140}
      visibleRange={5}
      pageSize={10}
      pageSizeOptions={[10, 20, 30]}
    />
  ),
};

export const Themed: Story = {
  name: 'Themed',
  render: () => (
    <ThemeProvider theme={theme}>
      <StatefulPagination
        total={150}
        visibleRange={3}
        pageSize={10}
        pageSizeOptions={[10, 20, 30]}
      />
    </ThemeProvider>
  ),
};

export const WithPageSizeProps: Story = {
  name: 'With pageSizeProps',
  render: () => (
    <StatefulPagination
      total={200}
      pageSizeProps={{ components: { IndicatorSeparator: null } }}
    />
  ),
};

export const WithDisabled: Story = {
  name: 'With disabled',
  render: () => <StatefulPagination disabled total={200} />,
};

export const WithShowTotals: Story = {
  name: 'With showTotals',
  render: () => <StatefulPagination showTotals total={270} />,
};
