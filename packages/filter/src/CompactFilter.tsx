import React, { useContext, useMemo } from 'react';
import { ThemeContext, ThemeProvider } from 'styled-components';

import Button from '@xcritical/button';
import Input from '@xcritical/input';

import {
  TopPanel,
  TopPanelButtons,
  RootPanel,
  TopPanelTags,
  SearchInputWrapper,
  Prefix,
  Postfix,
  MoreFilterSelect,
  Search,
  Tag,
} from './components';
import { IFilterComponentProps, IFilterTheme } from './interfaces';
import { getFilterTheme, groupBy } from './utils';

const PureCompactFilter: React.FC<IFilterComponentProps> = ({
  filters,
  activeFilters = [],
  searchInput,
  isSearchable = true,
  disabled = false,
  isAutoSelectFirstCondition = false,
  isAutoOpenAddedTag = false,
  isTagsVisible = true,
  moreName = 'More',
  resetName = 'Reset',
  searchName = 'Search',
  className = 'xc-filter',
  classNamePrefix = 'xc-filter',
  name,
  theme,
  prefix,
  postfix,
  onApply,
  onResetFilters,
  onChangeFilters,
  onSearchInputChange,
  'data-testid': dataTestId,
}) => {
  const contextTheme = useContext(ThemeContext);

  const filterTheme = useMemo(
    () => getFilterTheme<IFilterTheme>(theme ?? contextTheme ?? {}),
    [theme, contextTheme]
  );

  const mergedFilters = useMemo(
    () =>
      groupBy(
        activeFilters
          .filter((filter) => filter.column)
          .filter(
            ({ column }) =>
              !filters.find(({ field }) => field === column)?.isHidden
          ),
        'column'
      ),
    [activeFilters, filters]
  );

  return (
    <ThemeProvider theme={filterTheme}>
      <RootPanel className={className} data-testid={dataTestId}>
        <TopPanel>
          {prefix && (
            <Prefix data-testid={dataTestId && `${dataTestId}__prefix`}>
              {prefix}
            </Prefix>
          )}

          {isSearchable ? (
            <SearchInputWrapper>
              <Input
                className={`${classNamePrefix}__search-input`}
                data-testid={dataTestId && `${dataTestId}__search-input`}
                prefix={<Search />}
                value={searchInput}
                disabled={disabled}
                onChange={onSearchInputChange}
                appearance="filters-search"
              />
            </SearchInputWrapper>
          ) : null}

          {isTagsVisible && (
            <TopPanelTags>
              {Object.keys(mergedFilters).map((filterId) => (
                <Tag
                  className={`${classNamePrefix}__tag ${classNamePrefix}__tag--${filterId}`}
                  classNamePrefix={`${classNamePrefix}-tag`}
                  data-testid={dataTestId && `${dataTestId}__tag-${filterId}`}
                  name={name}
                  key={filterId}
                  filters={filters}
                  filterId={filterId}
                  conditions={mergedFilters[filterId]}
                  disabled={disabled}
                  filterTheme={filterTheme}
                  isAutoSelectFirstCondition={isAutoSelectFirstCondition}
                  isAutoOpenAddedTag={isAutoOpenAddedTag}
                  onApply={onApply}
                />
              ))}
            </TopPanelTags>
          )}

          <TopPanelButtons>
            <MoreFilterSelect
              className={`${classNamePrefix}__more ${classNamePrefix}-more`}
              data-testid={dataTestId && `${dataTestId}__more`}
              classNamePrefix={classNamePrefix}
              filters={filters}
              selectedFilters={activeFilters}
              disabled={disabled}
              isAutoOpenAddedTag={isAutoOpenAddedTag}
              filterTheme={filterTheme}
              onChange={onChangeFilters}>
              {moreName}
            </MoreFilterSelect>

            <Button
              className={`${classNamePrefix}__reset`}
              data-testid={dataTestId && `${dataTestId}__reset`}
              appearance="filters-reset"
              baseAppearance="link"
              disabled={disabled}
              onClick={onResetFilters}>
              {resetName}
            </Button>

            <Button
              className={`${classNamePrefix}__apply`}
              data-testid={dataTestId && `${dataTestId}__apply`}
              appearance="filters-apply"
              baseAppearance="primary"
              disabled={disabled}
              onClick={onApply}>
              {searchName}
            </Button>
          </TopPanelButtons>

          {postfix && (
            <Postfix data-testid={dataTestId && `${dataTestId}__postfix`}>
              {postfix}
            </Postfix>
          )}
        </TopPanel>
      </RootPanel>
    </ThemeProvider>
  );
};

export default PureCompactFilter;
