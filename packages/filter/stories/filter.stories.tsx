/* eslint-disable import/no-unresolved */
/* eslint-disable react/prop-types */
/* eslint-disable react/destructuring-assignment */
/* eslint-disable import/no-extraneous-dependencies */

import type { Meta, StoryObj } from '@storybook/react';
import React from 'react';
import { Provider } from 'react-redux';
import { createStore, combineReducers } from 'redux';
import { devToolsEnhancer } from 'redux-devtools-extension';
import { ThemeProvider } from 'styled-components';
import { darken } from 'polished';

import { IThemeNamespace, colors } from '@xcritical/theme';
import { buttonThemeNamespace, ButtonTheme } from '@xcritical/button';
import Select from '@xcritical/select';

import {
  filterReducer,
  filterThemeNamespace,
  CompactFilter,
  IFilterTheme,
} from '../src';

import { CompactFilterContainer, ExternalFilterContainer } from './pages';
import { salesStatus, simpleData } from './data/simpleData';

const store = createStore(
  combineReducers({ filter: filterReducer }),
  devToolsEnhancer({})
);

const themeTwo: IThemeNamespace = {
  [buttonThemeNamespace]: {
    appearance: {
      'filter-tag': {
        paddingRight: 0,
        selected: {
          background: colors.PRIMARY,
          borderColor: colors.PRIMARY,
          boxShadowColor: darken(0.1, colors.PRIMARY),
          color: colors.WHITE,
          fill: colors.WHITE,
        },
      },
      'filters-more': {
        paddingRight: 10,
        paddingLeft: 10,
        prefixSpacing: 10,
        selected: {
          background: colors.PRIMARY,
          borderColor: colors.PRIMARY,
          boxShadowColor: darken(0.1, colors.PRIMARY),
          color: colors.WHITE,
          fill: colors.WHITE,
        },
      },
      'filters-apply': {},
      'filters-reset': {
        background: 'transparent',
        color: colors.PRIMARY,
        fontWeight: 'inherit',
        borderColor: 'transparent',
        padding: 5,
        marginLeft: 20,
        hover: {
          background: 'transparent',
          color: colors.PRIMARY,
          borderColor: 'transparent',
          textDecoration: 'underline',
          textDecorationColor: colors.PRIMARY,
        },
        _outline: {
          background: 'transparent',
          color: colors.PRIMARY,
          borderColor: 'transparent',
        },
      },
      'filter-tag-cancel-button-appearance': {},
      'filter-tag-delete-button-appearance': {},
    },
  } as ButtonTheme,
  [filterThemeNamespace]: {
    topPanel: {
      flexWrap: 'wrap',
    },
    searchInputWrapper: {
      order: 1,
      margin: 0,
      height: '36px',
    },
    topPanelTags: {
      width: '100%',
      order: 3,
      paddingTop: '10px',
    },
    topPanelButtons: {
      order: 2,
      margin: 0,
    },
  } as IFilterTheme,
};

const SelectWithValidation = (
  value: any,
  onChange: (value: any) => void,
  _condition?: string,
  validationError?: string
) => (
  <>
    <Select
      options={salesStatus}
      shouldFitContainer
      onChange={onChange}
      value={value}
    />
    {validationError && (
      <div style={{ color: colors.DANGER }}>{validationError}</div>
    )}
  </>
);

const filtersWithValidation = simpleData.map((filter) => {
  const generalMap = {
    ...filter,
    validate: (conditions) => {
      const validationErrors = {};

      conditions.forEach((condition) => {
        if (!condition.value) {
          validationErrors[condition.key] = 'Filed is required';
        }
      });

      return validationErrors;
    },
  };

  if (filter.field === 'status') {
    generalMap.Element = SelectWithValidation;
  }

  return generalMap;
});

const meta: Meta<typeof CompactFilter> = {
  component: CompactFilter,
  decorators: [
    (Story) => (
      <Provider store={store}>
        <Story />
      </Provider>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof CompactFilter>;

export const SimpleFilter: Story = {
  name: 'Simple Filter',
  render: () => <CompactFilterContainer />,
};

export const WithTheme: Story = {
  name: 'With Theme',
  render: () => (
    <ThemeProvider theme={themeTwo}>
      <CompactFilterContainer />
    </ThemeProvider>
  ),
};

export const WithDisabled: Story = {
  name: 'With Disabled',
  render: () => <CompactFilterContainer disabled />,
};

export const WithPrefix: Story = {
  name: 'With Prefix',
  render: () => (
    <CompactFilter name="withPrefix" filters={[]} prefix={<div>Prefix</div>} />
  ),
};

export const WithPostfix: Story = {
  name: 'With Postfix',
  render: () => (
    <CompactFilter
      name="withPostfix"
      filters={[]}
      postfix={<div>Postfix</div>}
    />
  ),
};

export const WithAutoSelectFirstCondition: Story = {
  name: 'With Auto Select First Condition',
  render: () => (
    <CompactFilter
      name="withAutoSelectFirstCondition"
      isAutoSelectFirstCondition
      filters={simpleData}
    />
  ),
};

export const WithAutoOpenAddedTag: Story = {
  name: 'With Auto Open Added Tag',
  render: () => (
    <CompactFilter
      name="withAutoOpenAddedTag"
      isAutoOpenAddedTag
      filters={simpleData}
    />
  ),
};

export const WithAutoOpenAddedTagAndSelectFirstCondition: Story = {
  name: 'With Auto Open Added Tag And Select First Condition',
  render: () => (
    <CompactFilter
      isAutoOpenAddedTag
      isAutoSelectFirstCondition
      name="withAutoOpenAddedTagAndSelectFirstCondition"
      filters={simpleData}
    />
  ),
};

export const WithCustomNames: Story = {
  name: 'With Custom Names',
  render: () => (
    <CompactFilter
      name="withCustomNames"
      moreName="Add Field Name"
      resetName="Reset Filters"
      searchName="Start Search"
      filters={simpleData}
    />
  ),
};

export const WithValidation: Story = {
  name: 'With Validation',
  render: () => (
    <CompactFilter name="withValidation" filters={filtersWithValidation} />
  ),
};

export const WithHiddenTags: Story = {
  name: 'With Hidden Tags',
  render: () => <CompactFilterContainer isTagsVisible={false} />,
};

export const ExternalFilter: Story = {
  name: 'External Filter',
  render: () => <ExternalFilterContainer />,
};

export const WithTestId: Story = {
  name: 'With data-testid',
  render: () => (
    <CompactFilter
      data-testid="compact-filter-example"
      name="withTestId"
      filters={simpleData}
    />
  ),
};
