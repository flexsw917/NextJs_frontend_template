'use client';

import type { ComponentProps } from 'react';
import { type Control, type FieldPath, type FieldValues, useController } from 'react-hook-form';

import { Input } from '@/components/base/input/input';

export interface RHFInputProps<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
> extends Omit<
  ComponentProps<typeof Input>,
  'name' | 'onChange' | 'onBlur' | 'value' | 'isInvalid' | 'hint'
> {
  name: TName;
  control: Control<TFieldValues>;
  hint?: ComponentProps<typeof Input>['hint'];
}

export const RHFInput = <
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
>({
  name,
  control,
  hint,
  ...props
}: RHFInputProps<TFieldValues, TName>) => {
  const {
    field,
    fieldState: { error, invalid },
  } = useController({
    name,
    control,
  });

  return (
    <Input {...props} {...field} name={name} isInvalid={invalid} hint={error?.message || hint} />
  );
};

RHFInput.displayName = 'RHFInput';
