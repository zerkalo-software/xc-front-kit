import React from 'react';
import { components } from 'react-select';

const getValue = ({ data, selectProps }): string =>
  selectProps.getOptionValue(data);

/**
 * react-select doesn't set unknown props on its elements, but keeps them in selectProps.
 * This adds `data-testid` from there to an element that react-select already renders.
 */
export const withTestId = <TComponent,>(
  component: TComponent,
  getPostfix: (props: any) => string
): TComponent => {
  const Component = component as React.ComponentType<any>;

  const WithTestId = (props: any): React.ReactElement => {
    const { innerProps, selectProps } = props;
    const testId = selectProps['data-testid'];

    if (!testId) {
      return <Component {...props} />;
    }

    return (
      <Component
        {...props}
        innerProps={{
          ...innerProps,
          'data-testid': `${testId}${getPostfix(props)}`,
        }}
      />
    );
  };

  return WithTestId as TComponent;
};

const InputWithTestId = (props: any): React.ReactElement => {
  const { selectProps } = props;
  const testId = selectProps['data-testid'];

  // this component has no innerProps: it sets the props it doesn't know on <input>
  return (
    <components.Input
      {...props}
      {...(testId ? { 'data-testid': `${testId}__input` } : {})}
    />
  );
};

export const componentsWithTestId = {
  SelectContainer: withTestId(components.SelectContainer, () => ''),
  Control: withTestId(components.Control, () => '__control'),
  Input: InputWithTestId as typeof components.Input,
  Placeholder: withTestId(components.Placeholder, () => '__placeholder'),
  SingleValue: withTestId(components.SingleValue, () => '__single-value'),
  MultiValueContainer: withTestId(
    components.MultiValueContainer,
    (props) => `__value-${getValue(props)}`
  ),
  LoadingIndicator: withTestId(components.LoadingIndicator, () => '__loading'),
  Menu: withTestId(components.Menu, () => '__menu'),
  Option: withTestId(
    components.Option,
    (props) => `__option-${getValue(props)}`
  ),
  NoOptionsMessage: withTestId(
    components.NoOptionsMessage,
    () => '__no-options'
  ),
  LoadingMessage: withTestId(
    components.LoadingMessage,
    () => '__loading-message'
  ),
};

export const getRemovePostfix = (props: any): string =>
  `__remove-${getValue(props)}`;
