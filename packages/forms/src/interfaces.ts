import { DetailedHTMLProps, FormHTMLAttributes, Ref } from 'react';

export interface IFormProps
  extends DetailedHTMLProps<
    FormHTMLAttributes<HTMLFormElement>,
    HTMLFormElement
  > {
  name: string;
  namespace?: string;
  className?: string;
  'data-testid'?: string;
}

export interface IFormContext {
  formName: string;
  fields: string[];
  namespace?: string;
  formTestId?: string;
}

export interface IFormFieldState {
  changed: boolean;
  touch: boolean;
}

export interface IFormState<TModel = { [fieldName: string]: any } | undefined> {
  source: TModel;
  model: TModel;
  isNew: boolean;
  isChanged: boolean;
  errors: Partial<Record<keyof TModel, any>>;
  fields: Partial<Record<keyof TModel, IFormFieldState>>;
  showAllErrors: boolean;
}

export interface IFormStateMap {
  [formName: string]: IFormState;
}

export type ElementRef<C> = 'ref' extends keyof C
  ? NonNullable<C['ref']> extends Ref<infer Instance>
    ? Instance
    : never
  : never;

export type FormFieldProps<TComponentProps> = Omit<
  TComponentProps,
  keyof IFormFieldComponentProps
> & {
  component: React.ComponentType<TComponentProps & IFormFieldComponentProps>;
  name: string;
  innerRef?: React.Ref<ElementRef<TComponentProps>>;
  /** Passed to `component`, which has to set it on its own element. */
  'data-testid'?: string;
  onChange?: IFormFieldComponentProps['onChange'];
};

export interface IFormFieldComponentProps {
  onChange: (...args: any[]) => void;
  invalid?: boolean;
  error?: string | string[];
  value: any;
  initialValue?: any;
}
