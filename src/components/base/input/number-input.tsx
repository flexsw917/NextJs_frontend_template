'use client';

import {
  type ComponentProps,
  type ForwardedRef,
  forwardRef,
  type MutableRefObject,
  useCallback,
  useEffect,
  useRef,
  useState,
} from 'react';

import { Input } from './input';

type BaseInputProps = ComponentProps<typeof Input>;

export interface NumberInputProps extends Omit<
  BaseInputProps,
  'type' | 'value' | 'defaultValue' | 'onChange'
> {
  value?: number | null;
  defaultValue?: number | null;
  onChange?: (value: number | undefined) => void;
  formatter?: (value: number | null | undefined) => string;
  parser?: (value: string) => string | number | null | undefined;
}

const assignForwardedRef = (ref: ForwardedRef<HTMLInputElement>, node: HTMLInputElement | null) => {
  if (typeof ref === 'function') {
    ref(node);
  } else if (ref) {
    (ref as MutableRefObject<HTMLInputElement | null>).current = node;
  }
};

const isNumericCharacter = (char: string) => (char >= '0' && char <= '9') || char === '.';

const countNumericCharacters = (value: string, endIndex: number) => {
  let count = 0;

  for (let i = 0; i < Math.min(endIndex, value.length); i++) {
    if (isNumericCharacter(value[i])) {
      count++;
    }
  }

  return count;
};

const findCaretIndexByNumericCount = (value: string, targetCount: number) => {
  if (targetCount <= 0) {
    return 0;
  }

  let numericSeen = 0;

  for (let i = 0; i < value.length; i++) {
    if (isNumericCharacter(value[i])) {
      numericSeen++;
      if (numericSeen >= targetCount) {
        return i + 1;
      }
    }
  }

  return value.length;
};

const sanitizeNumericString = (value: string) => {
  let hasDecimalPoint = false;

  return Array.from(value).reduce((acc, char) => {
    if (char >= '0' && char <= '9') {
      return acc + char;
    }

    if (char === '.' && !hasDecimalPoint) {
      hasDecimalPoint = true;
      return acc + char;
    }

    return acc;
  }, '');
};

const formatNumberValue = (value?: number | null) =>
  typeof value === 'number' && !Number.isNaN(value) ? sanitizeNumericString(`${value}`) : '';

export const NumberInput = forwardRef<HTMLInputElement, NumberInputProps>(
  ({ value, defaultValue, onChange, inputMode, formatter, parser, ...props }, forwardedRef) => {
    const inputElementRef = useRef<HTMLInputElement | null>(null);
    const setRefs = useCallback(
      (node: HTMLInputElement | null) => {
        inputElementRef.current = node;
        assignForwardedRef(forwardedRef, node);
      },
      [forwardedRef],
    );

    const restoreCaretPosition = useCallback((renderedValue: string, count?: number) => {
      if (count === undefined) {
        return;
      }

      const inputNode = inputElementRef.current;

      if (!inputNode || document.activeElement !== inputNode) {
        return;
      }

      const targetIndex = findCaretIndexByNumericCount(renderedValue, count);

      requestAnimationFrame(() => {
        if (!inputNode || document.activeElement !== inputNode) {
          return;
        }

        inputNode.setSelectionRange(targetIndex, targetIndex);
      });
    }, []);

    const getDisplayValue = useCallback(
      (numericValue?: number | null) => {
        if (formatter) {
          return formatter(numericValue ?? undefined) ?? '';
        }
        return formatNumberValue(numericValue);
      },
      [formatter],
    );

    const [displayValue, setDisplayValue] = useState<string>(() =>
      getDisplayValue(value ?? defaultValue ?? undefined),
    );
    const isInternalUpdate = useRef(false);
    const lastNumericValueRef = useRef<number | undefined>(value ?? defaultValue ?? undefined);

    useEffect(() => {
      if (isInternalUpdate.current) {
        isInternalUpdate.current = false;
        return;
      }

      lastNumericValueRef.current = value ?? undefined;

      setDisplayValue(getDisplayValue(value));
    }, [getDisplayValue, value]);

    const handleChange = (nextValue: string) => {
      const inputNode = inputElementRef.current;
      const selectionStart =
        inputNode && document.activeElement === inputNode && inputNode.selectionStart !== null
          ? inputNode.selectionStart
          : undefined;
      const numericCharsBeforeCaret =
        selectionStart !== undefined
          ? countNumericCharacters(nextValue, selectionStart)
          : undefined;

      isInternalUpdate.current = true;
      let parsedString: string | undefined;

      let hasTrailingDecimalPoint = false;

      if (parser) {
        const parsedValue = parser(nextValue);
        if (parsedValue === undefined || parsedValue === null || parsedValue === '') {
          setDisplayValue(formatter ? (formatter(undefined) ?? '') : '');
          lastNumericValueRef.current = undefined;
          onChange?.(undefined);
          return;
        }

        parsedString = typeof parsedValue === 'number' ? `${parsedValue}` : `${parsedValue}`.trim();

        hasTrailingDecimalPoint = parsedString.endsWith('.');
      } else {
        const sanitizedValue = sanitizeNumericString(nextValue);

        if (sanitizedValue === '' || sanitizedValue === '.') {
          setDisplayValue('');
          lastNumericValueRef.current = undefined;
          onChange?.(undefined);
          return;
        }

        parsedString = sanitizedValue;

        hasTrailingDecimalPoint = parsedString.endsWith('.');
      }

      if (parsedString === '.') {
        setDisplayValue(formatter ? (formatter(undefined) ?? '') : '');
        lastNumericValueRef.current = undefined;
        onChange?.(undefined);
        return;
      }

      const numericValue = Number(parsedString);

      if (Number.isNaN(numericValue)) {
        return;
      }

      lastNumericValueRef.current = numericValue;
      const formattedValue = formatter ? (formatter(numericValue) ?? parsedString) : parsedString;
      const nextDisplayValue =
        hasTrailingDecimalPoint && !formattedValue.endsWith('.')
          ? `${formattedValue}.`
          : formattedValue;

      setDisplayValue(nextDisplayValue);
      onChange?.(numericValue);

      restoreCaretPosition(nextDisplayValue, numericCharsBeforeCaret);
    };

    const handleBlur = () => {
      if (lastNumericValueRef.current === undefined) {
        setDisplayValue(formatter ? (formatter(undefined) ?? '') : '');
        return;
      }

      setDisplayValue(getDisplayValue(lastNumericValueRef.current));
    };

    return (
      <Input
        {...props}
        ref={setRefs}
        value={displayValue}
        inputMode={inputMode ?? 'decimal'}
        onChange={handleChange}
        onBlur={handleBlur}
      />
    );
  },
);

NumberInput.displayName = 'NumberInput';
