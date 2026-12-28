/* eslint-disable import/no-extraneous-dependencies */
import React, { useMemo, useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { ThemeProvider } from 'styled-components';

import Modal from '@xcritical/modal';

import Drawer, { drawerThemeNamespace, IDrawerProps } from '../src';
import { defaultDrawerTheme } from '../src/theme';

type DrawerArgs = Pick<
  IDrawerProps,
  | 'appearance'
  | 'title'
  | 'isRTL'
  | 'isMovable'
  | 'withCloseButton'
  | 'withBlanket'
> & {
  withCustomCloseIcon: boolean;
  repeatChildrenText: number;
};

const LongText: React.FC<{ repeat: number }> = ({ repeat }) => (
  <>
    <div>Content</div>
    <div>
      <p>{'lorem impsum long text '.repeat(repeat)}</p>
    </div>
  </>
);

const BasicDrawer: React.FC<DrawerArgs> = ({
  withCustomCloseIcon,
  repeatChildrenText,
  ...drawerProps
}) => {
  const [isOpen, setIsOpen] = useState(false);

  const handleChangeState = (): void => {
    setIsOpen(!isOpen);
  };

  return (
    <>
      <Drawer
        {...drawerProps}
        classNamePrefix="at-drawer"
        isOpen={isOpen}
        onClose={handleChangeState}
        closeIconComponent={withCustomCloseIcon ? <div>X</div> : undefined}>
        <LongText repeat={repeatChildrenText} />
      </Drawer>
      <button type="button" onClick={handleChangeState}>
        Click for show/hide Drawer
      </button>
    </>
  );
};

const DrawerWithModalOnClose: React.FC<
  Pick<DrawerArgs, 'repeatChildrenText'>
> = ({ repeatChildrenText }) => {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleCloseModal = (): void => setIsModalOpen(false);

  const handleChangeState = (): void => {
    setIsDrawerOpen(!isDrawerOpen);

    if (isDrawerOpen) setIsModalOpen(true);
  };

  return (
    <div>
      <Drawer isOpen={isDrawerOpen} onClose={handleChangeState} withBlanket>
        <LongText repeat={repeatChildrenText} />
      </Drawer>
      <button type="button" onClick={handleChangeState}>
        Click for show/hide Drawer
      </button>
      <Modal
        name="modal"
        title="☠️"
        isOpen={isModalOpen}
        onModalCancel={handleCloseModal}>
        <div>Bye-bye, Drawer!</div>
      </Modal>
    </div>
  );
};

const ThemedDrawer: React.FC<Omit<DrawerArgs, 'repeatChildrenText'>> = ({
  withCustomCloseIcon,
  ...drawerProps
}) => {
  const defaultTheme = useMemo(
    () =>
      JSON.stringify(
        {
          [drawerThemeNamespace]: {
            appearance: {
              red: {
                wrapper: {
                  background: 'red',
                },
              },
              ...defaultDrawerTheme.appearance,
            },
          },
        },
        null,
        2
      ),
    []
  );

  const [isOpen, setIsOpen] = useState(false);
  const [draftTheme, setDraftTheme] = useState(defaultTheme);
  const [theme, setTheme] = useState(JSON.parse(defaultTheme));
  const [hasError, setHasError] = useState(false);

  const handleChangeState = (): void => {
    setIsOpen(!isOpen);
  };

  const handleChangeTheme = (
    e: React.ChangeEvent<HTMLTextAreaElement>
  ): void => {
    setDraftTheme(e.target.value);
    setHasError(false);
  };

  const handleConfirmTheme = (): void => {
    try {
      const newTheme = JSON.parse(draftTheme);
      setDraftTheme(JSON.stringify(newTheme, null, 2));
      setTheme(newTheme);
    } catch (error) {
      console.error(error);
      setHasError(true);
    }
  };

  return (
    <ThemeProvider theme={theme}>
      <Drawer
        {...drawerProps}
        title={<h1>Custom title</h1>}
        isOpen={isOpen}
        onClose={handleChangeState}
        closeIconComponent={withCustomCloseIcon ? <div>X</div> : undefined}>
        <div>Content</div>
        <div>
          <textarea
            value={draftTheme}
            onChange={handleChangeTheme}
            style={{
              width: '600px',
              height: '600px',
              border: hasError ? '1px solid red' : '1px solid green',
            }}
          />
          <button type="button" onClick={handleConfirmTheme}>
            Confirm theme
          </button>
        </div>
      </Drawer>
      <button type="button" onClick={handleChangeState}>
        Click for show/hide Drawer
      </button>
    </ThemeProvider>
  );
};

const DrawerWithPrevWidth: React.FC<DrawerArgs> = ({
  withCustomCloseIcon,
  repeatChildrenText,
  ...drawerProps
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [width, setWidth] = useState(800);

  const handleChangeState = (): void => {
    setIsOpen(!isOpen);
  };

  return (
    <>
      <Drawer
        {...drawerProps}
        isOpen={isOpen}
        onClose={handleChangeState}
        onChangeWidth={setWidth}
        width={width}
        closeIconComponent={withCustomCloseIcon ? <div>X</div> : undefined}>
        <LongText repeat={repeatChildrenText} />
      </Drawer>
      <button type="button" onClick={handleChangeState}>
        Click for show/hide Drawer
      </button>
    </>
  );
};

const TestIdExample: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <Drawer
        data-testid="drawer-example"
        title="This is Drawer"
        maxWidth={400}
        withCloseButton
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}>
        Content
      </Drawer>
      <button type="button" onClick={() => setIsOpen(true)}>
        Open Drawer
      </button>
    </>
  );
};

const meta: Meta<DrawerArgs> = {
  title: 'drawer/stories/Drawer',
  args: {
    appearance: 'default',
    title: 'This is Drawer',
    isRTL: false,
    isMovable: true,
    withCloseButton: true,
    withBlanket: true,
    withCustomCloseIcon: true,
    repeatChildrenText: 600,
  },
};

export default meta;
type Story = StoryObj<DrawerArgs>;

export const Basic: Story = {
  name: 'Basic',
  render: (args) => <BasicDrawer {...args} />,
};

export const ActionAfterClosing: Story = {
  name: 'Do something after closing Drawer',
  render: ({ repeatChildrenText }) => (
    <DrawerWithModalOnClose repeatChildrenText={repeatChildrenText} />
  ),
};

export const Themed: Story = {
  name: 'Themed',
  args: { appearance: 'red' },
  render: (args) => <ThemedDrawer {...args} />,
};

export const OpenWithPrevWidth: Story = {
  name: 'Open with prev width',
  render: (args) => <DrawerWithPrevWidth {...args} />,
};

export const WithTestId: Story = {
  name: 'With data-testid',
  render: () => <TestIdExample />,
};
