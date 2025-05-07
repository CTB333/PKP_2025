import React, {useCallback} from 'react';
import {useUserStore} from '../../stores/useUserStore';
import useGetEvents from '../api/useGetEvents';
import useGetPayments from '../api/useGetPayments';
import useGetEventPayments from '../api/useGetEventPayments';
import {IEvent} from '../../interfaces/event';
import toString from '../../utils/toString';

const useViewAllFundsPage = () => {
  const {user} = useUserStore();

  const {events, loading: eventsLoading} = useGetEvents({
    eventIds: user.events,
    all: false,
  });
  const paymentIds = events
    .flatMap(event =>
      event.vendors.flatMap(vendor => [vendor.paymentId, vendor.depositId]),
    )
    .filter(paymentId => paymentId) as string[];
  const {payments, loading: paymentsLoading} = useGetPayments({
    paymentIds,
    fireOnNavigate: true,
  });

  const getEventPaymentTotal = useCallback(
    (event: IEvent) => {
      let total = 0;
      let eventPaymentIds = event.vendors
        .flatMap(vendor => [vendor.paymentId, vendor.depositId])
        .filter(paymentId => paymentId) as string[];
      let eventPayments = payments.filter(payment =>
        eventPaymentIds.includes(payment.paymentId),
      );

      for (let payment of eventPayments) {
        total += payment.price;
      }

      return total;
    },
    [toString(payments)],
  );

  return {
    events,
    eventsLoading,
    paymentsLoading,

    getEventPaymentTotal,
  };
};

export default useViewAllFundsPage;
