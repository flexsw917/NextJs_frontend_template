'use client';

import type { ComponentProps } from 'react';
import { type Control, type FieldPath, type FieldValues, useController } from 'react-hook-form';

import { NumberInput } from '@/components/base/input/number-input';

export interface RHFNumberInputProps<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
> extends Omit<
  ComponentProps<typeof NumberInput>,
  'name' | 'onChange' | 'onBlur' | 'value' | 'isInvalid' | 'hint'
> {
  name: TName;
  control: Control<TFieldValues>;
  hint?: ComponentProps<typeof NumberInput>['hint'];
}

export const RHFNumberInput = <
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
>({
  name,
  control,
  hint,
  ...props
}: RHFNumberInputProps<TFieldValues, TName>) => {
  const {
    field: { value, onChange, onBlur, ref },
    fieldState: { error, invalid },
  } = useController({
    name,
    control,
  });

  return (
    <NumberInput
      {...props}
      ref={ref}
      name={name}
      value={typeof value === 'number' || value === null ? (value as number | null) : undefined}
      onChange={(nextValue) => {
        onChange(nextValue);
      }}
      onBlur={onBlur}
      isInvalid={invalid}
      hint={error?.message || hint}
    />
  );
};

RHFNumberInput.displayName = 'RHFNumberInput';
