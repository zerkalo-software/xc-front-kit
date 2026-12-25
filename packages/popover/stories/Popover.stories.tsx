/* eslint-disable import/no-extraneous-dependencies */
import React, { useState } from 'react';
import styled, { ThemeProvider } from 'styled-components';
import { Grid, Cell } from 'styled-css-grid';
import type { Meta, StoryObj } from '@storybook/react';

import { IPopover, Popover, popoverThemeNamespace } from '../src';

const theme = {
  [popoverThemeNamespace]: {
    appearance: {
      default: {
        content: {
          background: '#ddd',
          padding: '5px 10px',
          border: '1px solid #777',
          borderRadius: '5px',
          boxShadow: '0 0 5px rgba(0, 0, 0, 0.3)',
        },
        arrow: {
          background: '#ddd',
          border: {
            color: '#777',
          },
        },
      },
    },
  },
};

const ComponentWithPopover = styled.div`
  box-sizing: border-box;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 15px;
  color: #fff;
  background-color: #7b7b7b;
  margin: 0 auto 40px auto;
`;

const Wrapper = styled.div`
  width: 300px;
  display: inline-block;
`;

const popoverContent = <div>Popover Content</div>;

const Controlled: React.FC = () => {
  const [controlledVisible, setControlledVisible] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setControlledVisible(!controlledVisible)}>
        Toggle
      </button>
      <hr />
      <Popover
        position="bottom center"
        content={popoverContent}
        visible={controlledVisible}>
        <ComponentWithPopover>Bottom Center</ComponentWithPopover>
      </Popover>
    </>
  );
};

const ControlledHover: React.FC = () => {
  const [controlledVisible, setControlledVisible] = useState(false);

  const handleVisibleChange = (visible: boolean): void => {
    setControlledVisible(visible);
  };

  return (
    <Popover
      position="bottom center"
      content={popoverContent}
      visible={controlledVisible}
      onVisibleChange={handleVisibleChange}>
      <ComponentWithPopover>Bottom Center</ComponentWithPopover>
    </Popover>
  );
};

const ControlledClick: React.FC = () => {
  const [controlledVisible, setControlledVisible] = useState(false);

  const handleVisibleChange = (visible: boolean): void => {
    setControlledVisible(visible);
  };

  return (
    <Popover
      trigger="click"
      position="bottom center"
      content={popoverContent}
      visible={controlledVisible}
      onVisibleChange={handleVisibleChange}>
      <ComponentWithPopover>Bottom Center</ComponentWithPopover>
    </Popover>
  );
};

const positionGroups: { title: string; positions: IPopover['position'][] }[] = [
  { title: 'Top', positions: ['top left', 'top center', 'top right'] },
  {
    title: 'Bottom',
    positions: ['bottom left', 'bottom center', 'bottom right'],
  },
  { title: 'Left', positions: ['left top', 'left middle', 'left bottom'] },
  { title: 'Right', positions: ['right top', 'right middle', 'right bottom'] },
];

const AllPositions: React.FC<{ withArrow?: boolean }> = ({ withArrow }) => (
  <Grid columns={2}>
    {positionGroups.map(({ title, positions }) => (
      <Cell center key={title}>
        <h1>{title}</h1>
        <Wrapper>
          {positions.map((position) => (
            <Popover
              key={position}
              position={position}
              visible
              withArrow={withArrow}
              content={popoverContent}
              className="at-popover-root"
              classNamePrefix="at-popover">
              <ComponentWithPopover style={{ textTransform: 'capitalize' }}>
                {position}
              </ComponentWithPopover>
            </Popover>
          ))}
        </Wrapper>
      </Cell>
    ))}
  </Grid>
);

const ControlledOutsideClickPopover: React.FC = () => {
  const [controlledVisible, setControlledVisible] = useState(false);

  const handleVisibleChange = (): void => {
    setControlledVisible(false);
  };

  return (
    <>
      <button type="button" onClick={() => setControlledVisible(true)}>
        Click for view
      </button>
      <hr />
      <Popover
        trigger="click"
        position="bottom center"
        content={popoverContent}
        visible={controlledVisible}
        onOutsideClick={handleVisibleChange}>
        <ComponentWithPopover>Bottom Center</ComponentWithPopover>
      </Popover>
    </>
  );
};

const DynamicContentPopover: React.FC = () => {
  const [contentWidth, setContentWidth] = useState(150);
  const [contentHeight, setContentHeight] = useState(150);

  const content = (
    <div style={{ width: `${contentWidth}px`, height: `${contentHeight}px` }}>
      <h3>Dynamic Content</h3>
      <button type="button" onClick={() => setContentWidth(contentWidth + 50)}>
        Increase width
      </button>
      <button
        type="button"
        onClick={() => setContentHeight(contentHeight + 50)}>
        Increase height
      </button>
    </div>
  );

  return (
    <Popover position="bottom center" visible autoContentSize content={content}>
      <ComponentWithPopover>Bottom Center</ComponentWithPopover>
    </Popover>
  );
};

const meta: Meta<typeof Popover> = {
  component: Popover,
};

export default meta;
type Story = StoryObj<typeof Popover>;

export const Default: Story = {
  name: 'Default',
  render: () => <AllPositions />,
};

export const WithoutArrow: Story = {
  name: 'Without arrow',
  render: () => <AllPositions withArrow={false} />,
};

export const Themed: Story = {
  name: 'Themed',
  render: () => (
    <ThemeProvider theme={theme}>
      <Popover position="bottom center" visible content={popoverContent}>
        <ComponentWithPopover>Bottom Center</ComponentWithPopover>
      </Popover>
    </ThemeProvider>
  ),
};

export const ControlledByButton: Story = {
  name: 'Controlled',
  render: () => <Controlled />,
};

export const ShowOnHover: Story = {
  name: 'Show on hover',
  render: () => (
    <Popover position="bottom center" content={popoverContent}>
      <Wrapper>
        <ComponentWithPopover style={{ marginBottom: 0 }}>
          Bottom Center
        </ComponentWithPopover>
      </Wrapper>
    </Popover>
  ),
};

export const ControlledOnHover: Story = {
  name: 'Controlled hover',
  render: () => <ControlledHover />,
};

export const ShowOnClick: Story = {
  name: 'Show on click',
  render: () => (
    <Popover trigger="click" position="bottom center" content={popoverContent}>
      <Wrapper>
        <ComponentWithPopover style={{ marginBottom: 0 }}>
          Bottom Center
        </ComponentWithPopover>
      </Wrapper>
    </Popover>
  ),
};

export const ControlledOnClick: Story = {
  name: 'Controlled click',
  render: () => <ControlledClick />,
};

export const ControlledOutsideClick: Story = {
  name: 'Controlled outsideClick',
  render: () => <ControlledOutsideClickPopover />,
};

export const FitContainerWidth: Story = {
  name: 'Content fit container width',
  render: () => (
    <Popover
      position="bottom center"
      visible
      shouldFitContainer
      content={popoverContent}>
      <ComponentWithPopover>Bottom Center</ComponentWithPopover>
    </Popover>
  ),
};

export const DynamicContentSize: Story = {
  name: 'Reposition when content size change',
  render: () => <DynamicContentPopover />,
};

export const WithTestId: Story = {
  name: 'With data-testid',
  render: () => (
    <Popover
      data-testid="popover-example"
      position="bottom center"
      visible
      content={popoverContent}>
      <ComponentWithPopover>Bottom Center</ComponentWithPopover>
    </Popover>
  ),
};
