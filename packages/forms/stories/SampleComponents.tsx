/* eslint-disable import/no-extraneous-dependencies */
import React from 'react';
import styled from 'styled-components';

// eslint-disable-next-line import/no-unresolved
import XcInput from '@xcritical/input';

// With @types/react < 19, FormField rejects forwardRef and styled components
// because their optional `onChange` does not match in `propTypes`.
// Try removing this cast after the upgrade to @types/react 19.
const asFormComponent = (component: React.ElementType) =>
  component as React.ComponentType<any>;

export const FormInput = asFormComponent(XcInput);
export const Input = asFormComponent(styled.input``);
export const Textarea = asFormComponent(styled.textarea``);

export const InputWithErrorWrapper = styled.div`
  margin-bottom: 15px;
  span {
    color: red;
  }
`;
