/* eslint-disable jsx-a11y/label-has-associated-control */
/* eslint-disable jsx-a11y/control-has-associated-label */
/* eslint-disable import/no-unresolved */
import React from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { Provider } from 'react-redux';

import Form, { FormField } from '../src';

import { FormInput } from './SampleComponents';
import { storeWithNamespace } from './store';

const meta: Meta<typeof Form> = {
  component: Form,
  decorators: [
    (Story) => (
      <Provider store={storeWithNamespace}>
        <Story />
      </Provider>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof Form>;

export const NamespaceForm: Story = {
  name: 'Namespace Form',
  render: () => (
    <>
      <h1>Form with namespace</h1>
      <Form name="questionnaires" namespace="questionnaires.form">
        <div>
          <label>First Name</label>
          <div>
            <FormField
              name="firstName"
              component={FormInput}
              type="text"
              placeholder="First Name"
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
      </Form>
    </>
  ),
};
