import React, {useEffect, useState} from 'react';
import useLoadingError from '../utils/useLoadingError';
import {IPayment} from '../../interfaces/payment';
import useFetch from '../utils/useFetch';
import toString from '../../utils/toString';

type UseGetPayments = {
  paymentIds?: string[];
  fireOnNavigate?: boolean;
};

const useGetPayments = ({
  paymentIds = [],
  fireOnNavigate = false,
}: UseGetPayments) => {
  const {post} = useFetch();

  const {loading, error, setError, clearErr, startLoad, endLoad} =
    useLoadingError();
  const [payments, setPayments] = useState<IPayment[]>([]);

  useEffect(() => {
    if (fireOnNavigate) getPaymentsFromParams();
  }, [fireOnNavigate, toString(paymentIds)]);

  const getPayments = async (paymentIds: string[]) => {
    startLoad();

    const res = await post<{payments: IPayment[]}>('/payment/get', {
      paymentIds,
    });

    endLoad();
    if (res.err || !res.data)
      return setError(res.err ?? 'Internal Service Error');

    setPayments(res.data.payments);
  };

  const getPaymentsFromParams = async () => {
    await getPayments(paymentIds);
  };

  return {
    payments,
    loading,
    error,

    setError,
    clearErr,

    getPayments,
    getPaymentsFromParams,
  };
};

export default useGetPayments;
