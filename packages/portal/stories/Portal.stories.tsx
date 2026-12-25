import React from 'react';
import type { Meta, StoryObj } from '@storybook/react';

import Portal from '../src';

const meta: Meta<typeof Portal> = {
  component: Portal,
};

export default meta;
type Story = StoryObj<typeof Portal>;

export const WithTestId: Story = {
  name: 'With data-testid',
  render: () => (
    <>
      <Portal id="portal-example" zIndex={1} data-testid="portal-example-first">
        First portal
      </Portal>
      <Portal
        id="portal-example"
        zIndex={1}
        data-testid="portal-example-second">
        Second portal in the same root element
      </Portal>
    </>
  ),
};
