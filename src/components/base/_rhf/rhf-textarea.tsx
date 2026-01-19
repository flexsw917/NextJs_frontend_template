'use client';

import type { ComponentProps } from 'react';
import { type Control, type FieldPath, type FieldValues, useController } from 'react-hook-form';

import { TextArea } from '@/components/base/textarea/textarea';

export interface RHFTextAreaProps<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
> extends Omit<
  ComponentProps<typeof TextArea>,
  'name' | 'onChange' | 'onBlur' | 'value' | 'isInvalid' | 'hint'
> {
  name: TName;
  control: Control<TFieldValues>;
  hint?: ComponentProps<typeof TextArea>['hint'];
}

export const RHFTextArea = <
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
>({
  name,
  control,
  hint,
  ...props
}: RHFTextAreaProps<TFieldValues, TName>) => {
  const {
    field,
    fieldState: { error, invalid },
  } = useController({
    name,
    control,
  });

  return (
    <TextArea {...props} {...field} name={name} isInvalid={invalid} hint={error?.message || hint} />
  );
};

RHFTextArea.displayName = 'RHFTextArea';
