import React, {useEffect, useState} from 'react';
import {FieldErrors, FieldValues} from 'react-hook-form';
import toString from '../../utils/toString';

type UseFormError<T extends FieldValues> = {
  errors: FieldErrors<T>;
  submitCount: number;
  clearErrors: () => void;
};

export const useFormError = <T extends FieldValues>({
  errors,
  clearErrors,
  submitCount,
}: UseFormError<T>) => {
  const [errorText, setErrorText] = useState('');

  useEffect(() => {
    onErrorChange();
  }, [submitCount]);

  const onErrorChange = () => {
    for (let key in errors) {
      let message = errors[key]?.message;

      if (message) {
        setErrorText(message.toString());
        return;
      }
    }
  };

  const setError = (err: string) => {
    setErrorText(err);
    return false;
  };

  const clear = () => {
    setErrorText(``);
    clearErrors();
  };

  return {
    error: errorText,
    setError,
    clearError: clear,
    clear,
  };
};
