import React from 'react';
import {useUserStore} from '../../stores/useUserStore';
import useGetCustomerPayments from '../api/useGetCustomerPayments';
import useErrorSnackBar from '../snackbar/useErrorSnackBar';
import useGetEvents from '../api/useGetEvents';

const usePastPaymentsPage = () => {
  const user = useUserStore(state => state.user);

  const {
    payments,
    loading: paymentsLoading,
    error,
    clearErr,
  } = useGetCustomerPayments({
    userId: user.userId,
    fireOnNavigate: true,
  });
  const eventIds = [
    ...new Set(
      payments.map(payment => payment.eventId).filter(eventId => eventId),
    ),
  ] as string[];
  const {events, loading: eventsLoading} = useGetEvents({
    eventIds,
    fireOnNavigate: true,
  });

  const loading = paymentsLoading || eventsLoading;

  useErrorSnackBar({error: error, clear: clearErr});

  return {
    payments,
    events,
    loading,
  };
};

export default usePastPaymentsPage;
