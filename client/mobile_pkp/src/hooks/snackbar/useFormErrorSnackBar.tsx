import React from 'react';
import {FieldValues, FieldErrors} from 'react-hook-form';
import {useFormError} from '../utils/useFormError';
import useErrorSnackBar from './useErrorSnackBar';

type UseFormError<T extends FieldValues> = {
  errors: FieldErrors<T>;
  submitCount: number;
  clearErrors: () => void;
};

export const useFormErrorSnackBar = <T extends FieldValues>(
  props: UseFormError<T>,
) => {
  const {error, clear} = useFormError(props);
  useErrorSnackBar({error, clear});
};
