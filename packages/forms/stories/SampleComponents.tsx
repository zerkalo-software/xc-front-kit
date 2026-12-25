/* eslint-disable import/no-extraneous-dependencies */
import React from 'react';
import styled from 'styled-components';

// eslint-disable-next-line import/no-unresolved
import XcInput from '@xcritical/input';

export const FormInput = XcInput;
// `FormField` sets `value` from the form state, so its types reject a `value` prop.
// The radio buttons pass one, so they need a component with loose types.
export const RadioInput: React.ComponentType<any> = XcInput;
export const Input = styled.input``;
export const Textarea = styled.textarea``;

export const InputWithErrorWrapper = styled.div`
  margin-bottom: 15px;
  span {
    color: red;
  }
`;
