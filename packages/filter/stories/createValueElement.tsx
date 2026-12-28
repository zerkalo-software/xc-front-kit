/* eslint-disable import/no-unresolved */
import React, { ReactElement } from 'react';

import Select from '@xcritical/select';

import { IDictionary } from './interfaces';

export const DictionarySelector =
  (dictionaries: IDictionary[]) =>
  (value: any, onChange: (value: any) => void): ReactElement =>
    (
      <Select
        options={dictionaries}
        shouldFitContainer
        onChange={onChange}
        value={value}
      />
    );

export const BooleanSelector = (
  value: any,
  onChange: (value: any) => void
): ReactElement => (
  <select defaultValue="yes" onChange={(e) => onChange(e.target.value)}>
    {!value && <option selected>Please select...</option>}
    <option key="yes" value="yes">
      Yes
    </option>
    <option key="no" value="no">
      No
    </option>
  </select>
);

export const DateSelector = (
  value: any,
  onChange: (value: any) => void
): ReactElement => (
  <input
    type="date"
    value={value ?? ''}
    onChange={(e) => onChange(e.target.value)}
  />
);
