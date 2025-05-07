import React from 'react';
import useLoadingError from '../utils/useLoadingError';
import useFetch from '../utils/useFetch';

const useConfirmPaymentMethod = () => {
  const {loading, startLoad, endLoad, error, setError} = useLoadingError();
  const {post} = useFetch();

  const confirmPaymentMethod = async (
    paymentId: string,
    paymentMethodId: string,
    onError: (err: string) => void = () => {},
  ) => {
    startLoad();

    const res = await post<{}>(`/payment/method/confirm`, {
      paymentId,
      paymentMethodId,
    });

    endLoad();
    if (res.err) {
      onError(res.err);
      return setError(error);
    }

    // All good no action needed no data expected
  };

  return {
    loading,
    error,
    confirmPaymentMethod,
  };
};

export default useConfirmPaymentMethod;
