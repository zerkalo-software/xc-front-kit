import React, { useCallback, useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { ThemeProvider } from 'styled-components';

import SwitchWithTheme, {
  BaseSwitch,
  ISwitchProps,
  switchThemeNamespace,
} from '../src';

// The types of `withTheme` in styled-components 6.1 lose the component props.
// Remove this cast after upgrading styled-components.
const Switch = SwitchWithTheme as unknown as React.FC<
  Omit<ISwitchProps, 'theme'>
>;

const BasicSwitch: React.FC<BaseSwitch> = ({ theme: innerTheme, ...props }) => {
  const [isChecked, setIsChecked] = useState(false);

  const handlerChange = useCallback(() => {
    setIsChecked((prevState) => !prevState);
  }, [setIsChecked]);

  return (
    <ThemeProvider theme={innerTheme}>
      <Switch onChange={handlerChange} checked={isChecked} {...props} />
    </ThemeProvider>
  );
};

const emptyTheme = {};

const theme = {
  appearance: {
    customTheme: {
      container: {
        backgroundColor: 'red',
        checked: {
          backgroundColor: 'green',
        },
      },
    },
    mini: {
      container: {
        backgroundColor: 'rgb(50 67 78)',
        borderRadius: 5,
        width: 20,
        height: 4,
        checked: {
          backgroundColor: 'rgb(64 172 173 / 25%)',
        },
      },
      handle: {
        width: 12,
        height: 12,
        top: 0,
        bottom: 0,
        left: 0,
        backgroundColor: 'rgb(121 131 138)',
        checked: {
          left: '100%',
          backgroundColor: 'rgb(64, 172, 173)',
        },
      },
    },
    myAccount: {
      container: {
        margin: '0 9px',
        backgroundColor: 'rgb(161 161 161 / 35%)',
        borderRadius: 100,
        width: 19,
        height: 8,
        disabled: {
          opacity: 0.4,
        },
        checked: {
          backgroundColor: 'rgb(45 148 243 / 25%)',
        },
      },
      handle: {
        width: 18,
        height: 18,
        top: 0,
        bottom: 0,
        left: 0,
        transform: 'translateX(-50%)',
        backgroundColor: 'rgb(161 161 161)',
        checked: {
          left: '100%',
          transform: 'translateX(-50%)',
          backgroundColor: 'rgb(44 143 238)',
        },
      },
    },
  },
};

type SwitchArgs = Pick<BaseSwitch, 'disabled' | 'label' | 'labelPosition'>;

const meta: Meta<SwitchArgs> = {
  title: 'switch/stories/Switch',
  args: {
    disabled: false,
    label: 'Test Label',
    labelPosition: 'right',
  },
  argTypes: {
    labelPosition: { control: 'select', options: ['left', 'right'] },
  },
};

export default meta;
type Story = StoryObj<SwitchArgs>;

export const Basic: Story = {
  name: 'Basic',
  render: (args) => <BasicSwitch theme={emptyTheme} {...args} />,
};

export const WithCustomTheme: Story = {
  name: 'With Custom Theme',
  render: (args) => (
    <>
      <BasicSwitch
        theme={{ [switchThemeNamespace]: theme }}
        appearance="customTheme"
        {...args}
      />
      <br />
      <BasicSwitch
        theme={{ [switchThemeNamespace]: theme }}
        appearance="mini"
        {...args}
      />
      <br />
      <BasicSwitch
        theme={{ [switchThemeNamespace]: theme }}
        appearance="myAccount"
        {...args}
      />
    </>
  ),
};

export const ClassNameAndPrefix: Story = {
  name: 'className & Prefix',
  render: (args) => (
    <BasicSwitch
      theme={emptyTheme}
      {...args}
      className="at-switch-root"
      classNamePrefix="at-switch"
    />
  ),
};
