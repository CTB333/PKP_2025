import React, {useState} from 'react';
import useLoadingError from '../utils/useLoadingError';
import {IPayment} from '../../interfaces/payment';
import useEffectAfterInitial from '../utils/useEffectAfterInitial';
import useEffectOnce from '../utils/useEffectOnce';
import useFetch from '../utils/useFetch';

type UseGetCustomerPayments = {
  userId?: string;
  fireOnNavigate?: boolean;
};

const useGetCustomerPayments = ({
  userId,
  fireOnNavigate,
}: UseGetCustomerPayments) => {
  const {loading, setLoading, error, setError, clearErr} = useLoadingError();

  const [payments, setPayments] = useState<IPayment[]>([]);

  const {post} = useFetch();

  useEffectAfterInitial(() => {
    getPayments();
  }, [userId]);

  useEffectOnce(() => {
    if (!fireOnNavigate) return;
    getPayments();
  });

  const getPayments = async () => {
    if (!userId || loading) return;

    setLoading(true);
    const res = await post<{payments: IPayment[]}>(`/payment/get/customer`, {
      userId,
    });
    setLoading(false);
    if (res.err || !res.data)
      return setError(res.err ?? `Internal service error`);

    setPayments(res.data.payments);
  };

  return {
    payments,
    loading,
    error,

    getPayments,
    clearErr,
  };
};

export default useGetCustomerPayments;
