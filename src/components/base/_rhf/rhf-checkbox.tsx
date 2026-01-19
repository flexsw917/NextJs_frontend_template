'use client';

import type { ComponentProps } from 'react';
import { type Control, type FieldPath, type FieldValues, useController } from 'react-hook-form';

import { Checkbox } from '@/components/base/checkbox/checkbox';

export interface RHFCheckboxProps<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
> extends Omit<ComponentProps<typeof Checkbox>, 'name' | 'onChange' | 'onBlur' | 'isSelected'> {
  name: TName;
  control: Control<TFieldValues>;
}

export const RHFCheckbox = <
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
>({
  name,
  control,
  ...props
}: RHFCheckboxProps<TFieldValues, TName>) => {
  const {
    field: { value, onChange, onBlur },
    fieldState: { invalid },
  } = useController({
    name,
    control,
  });

  return (
    <Checkbox
      {...props}
      name={name}
      isSelected={value}
      onChange={onChange}
      onBlur={onBlur}
      isInvalid={invalid}
    />
  );
};

RHFCheckbox.displayName = 'RHFCheckbox';
