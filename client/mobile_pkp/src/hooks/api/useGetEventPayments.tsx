import React, {useEffect} from 'react';
import useGetPayments from './useGetPayments';
import {IEvent} from '../../interfaces/event';
import useGetEvent from './useGetEvent';
import toString from '../../utils/toString';

type UseGetEventPayments = {
  event?: IEvent;
  fireOnNavigate?: boolean;
};

const useGetEventPayments = ({
  event,
  fireOnNavigate = false,
}: UseGetEventPayments) => {
  const {payments, loading, error, setError, clearErr, getPayments} =
    useGetPayments({fireOnNavigate: false});

  useEffect(() => {
    if (fireOnNavigate) getEventPayments();
  }, [toString(event?.vendors), fireOnNavigate]);

  const getEventPaymentIds = () => {
    if (!event) return [];

    const allPaymentIds = event.vendors.flatMap(service => [
      service.depositId,
      service.paymentId,
    ]);
    const uniquePaymentIds = [
      ...new Set(allPaymentIds.filter(paymentId => paymentId != undefined)),
    ];

    return uniquePaymentIds;
  };

  const getEventPayments = async () => {
    if (!event) return;

    const paymentIds = getEventPaymentIds();
    await getPayments(paymentIds);
  };

  return {payments, loading, error, setError, clearErr, getEventPayments};
};

export default useGetEventPayments;
