/* eslint-disable jsx-a11y/label-has-associated-control */
/* eslint-disable jsx-a11y/control-has-associated-label */
/* eslint-disable import/no-unresolved */
import React, { useRef } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { Provider } from 'react-redux';

import Select from '@xcritical/select';
import Button from '@xcritical/button';

import Form, { FormField } from '../src';

import { FormInput, RadioInput, Textarea } from './SampleComponents';
import store from './store';

const selectOptions = [
  { value: 'ff0000', label: 'Red' },
  { value: '00ff00', label: 'Green' },
  { value: '0000ff', label: 'Blue' },
];

const SimpleFormExample: React.FC = () => {
  const ref = useRef<HTMLInputElement>(null);
  const handleFocus = (e) => {
    e.preventDefault();
    ref.current?.focus();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
  };

  return (
    <Form name="default" className="at-form" onSubmit={handleSubmit}>
      <div>
        <button type="button" onClick={handleFocus}>
          Focus to FirstName
        </button>
        <br />
        <label>First Name</label>
        <div>
          <FormField
            name="firstName"
            component={FormInput}
            type="text"
            placeholder="First Name"
            innerRef={ref}
          />
        </div>
      </div>
      <div>
        <label>Last Name</label>
        <div>
          <FormField
            name="lastName"
            component={FormInput}
            type="text"
            placeholder="Last Name"
          />
        </div>
      </div>
      <div>
        <label>Email</label>
        <div>
          <FormField
            name="email"
            component={FormInput}
            type="email"
            placeholder="Email"
          />
          <FormField
            name="favoriteColor"
            component={Select}
            options={selectOptions}
          />
        </div>
      </div>
      <div>
        <label>Sex</label>
        <div>
          <label>
            <FormField
              name="sex"
              component={RadioInput}
              type="radio"
              value="male"
            />
            Male
          </label>
          <label>
            <FormField
              name="sex"
              component={RadioInput}
              type="radio"
              value="female"
            />
            Female
          </label>
        </div>
      </div>
      <div>
        <label>Favorite Color</label>
        <div>
          <FormField
            name="favoriteColor"
            component={Select}
            options={selectOptions}
          />
        </div>
      </div>
      <div>
        <label htmlFor="employed">Employed</label>
        <div>
          <FormField
            name="employed"
            id="employed"
            component={FormInput}
            type="checkbox"
          />
        </div>
      </div>
      <div>
        <label>Notes</label>
        <div>
          <FormField name="notes" component={Textarea} />
        </div>
      </div>
      <div>
        <Button type="submit">Submit</Button>
      </div>
      <FormField
        id="text"
        name="text"
        type="text"
        placeholder="text"
        appearance="lg"
        component={FormInput}
      />
    </Form>
  );
};

const meta: Meta<typeof Form> = {
  component: Form,
  decorators: [
    (Story) => (
      <Provider store={store}>
        <Story />
      </Provider>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof Form>;

export const SimpleForm: Story = {
  name: 'Simple Form',
  render: () => <SimpleFormExample />,
};

export const WithTestId: Story = {
  name: 'With data-testid',
  render: () => (
    <Form name="withTestId" data-testid="form-example">
      <FormField
        name="firstName"
        component={FormInput}
        type="text"
        placeholder="First Name"
      />
      <FormField
        data-testid="form-field-own-id"
        name="lastName"
        component={FormInput}
        type="text"
        placeholder="Last Name"
      />
      <FormField name="sex" component={RadioInput} type="radio" value="male" />
      <FormField
        name="sex"
        component={RadioInput}
        type="radio"
        value="female"
      />
    </Form>
  ),
};
