import { AxiosError } from 'axios';

type ErrorCode =
  | 'VALIDATION_ERROR'
  | 'BAD_REQUEST'
  | 'UNAUTHORIZED'
  | 'FORBIDDEN'
  | 'NOT_FOUND'
  | 'CONFLICT'
  | 'RATE_LIMIT_EXCEEDED'
  | 'INTERNAL_ERROR';

type ValidationDetail = {
  field: string;
  message: string;
};

type ApiErrorResponse = {
  error: {
    code: ErrorCode;
    message: string;
    details?: ValidationDetail[];
    timestamp?: string;
    path?: string;
    requestId?: string;
  };
};

const ERROR_CODE_MESSAGES: Record<ErrorCode, string> = {
  VALIDATION_ERROR: 'Please check your input and try again',
  BAD_REQUEST: 'Invalid request',
  UNAUTHORIZED: 'Please sign in to continue',
  FORBIDDEN: "You don't have permission to perform this action",
  NOT_FOUND: 'The requested resource was not found',
  CONFLICT: 'This resource already exists',
  RATE_LIMIT_EXCEEDED: 'Too many requests. Please try again later',
  INTERNAL_ERROR: 'Something went wrong. Please try again later',
};

export const getErrorMessage = (error: unknown, fallback: string = 'An error occurred'): string => {
  if (error instanceof AxiosError) {
    const data = error.response?.data as ApiErrorResponse | undefined;
    const errorObj = data?.error;

    if (!errorObj) {
      return fallback;
    }

    if (errorObj.code === 'VALIDATION_ERROR' && errorObj.details?.length) {
      return errorObj.details.map((d) => d.message).join('. ');
    }

    return errorObj.message || ERROR_CODE_MESSAGES[errorObj.code] || fallback;
  }

  if (error instanceof Error) {
    return error.message;
  }

  return fallback;
};

export const getErrorCode = (error: unknown): ErrorCode | null => {
  if (error instanceof AxiosError) {
    const data = error.response?.data as ApiErrorResponse | undefined;
    return data?.error?.code ?? null;
  }
  return null;
};

export const getValidationErrors = (error: unknown): Record<string, string> | null => {
  if (error instanceof AxiosError) {
    const data = error.response?.data as ApiErrorResponse | undefined;
    const errorObj = data?.error;

    if (errorObj?.code === 'VALIDATION_ERROR' && errorObj.details?.length) {
      return errorObj.details.reduce(
        (acc, detail) => {
          acc[detail.field] = detail.message;
          return acc;
        },
        {} as Record<string, string>,
      );
    }
  }
  return null;
};
