import React, {useCallback, useState} from 'react';
import PaymentCalculator, {
  CalculatedPayment,
} from '../../utils/paymentCalculator';
import {IEvent} from '../../interfaces/event';
import useFetch from '../utils/useFetch';

import {PaymentKeys} from '../types/usePaymentSheetTypes';
import {FetchDataWithError} from '../types/useFetchTypes';
import {useUserStore} from '../../stores/useUserStore';
import {
  InitPaymentParams,
  InitPaymentResponse,
} from '../types/useEventPaymentTypes';
import useLoadingError from '../utils/useLoadingError';
import useErrorSnackBar from '../snackbar/useErrorSnackBar';
import {IAddress} from '../../interfaces/address';
import {IService} from '../../interfaces/service';
import useTimeoutEffect from '../utils/useTimeoutEffect';
import {useLoading} from '../utils/useLoading';

type UseEventPayment = {
  event?: IEvent;
  service?: IService;
};

type PaymentFeeResponse = {
  originalPrice: number;
  applicationFee: number;
  processingFee: number;
  totalFee: number;
  total: number;
};

const useEventPayment = ({event, service}: UseEventPayment) => {
  const user = useUserStore(state => state.user);

  const defaultFees: PaymentFeeResponse = {
    applicationFee: 0,
    processingFee: 0,
    originalPrice: 0,
    total: 0,
    totalFee: 0,
  };
  const [depositFees, setDepositFees] =
    useState<PaymentFeeResponse>(defaultFees);
  const [paymentFees, setPaymentFees] =
    useState<PaymentFeeResponse>(defaultFees);

  const {
    loading: depositFeeLoading,
    startLoad: startDepositFeeLoading,
    endLoad: endDepositFeeLoading,
  } = useLoading();
  const {
    loading: paymentFeeLoading,
    startLoad: startPaymentFeeLoading,
    endLoad: endPaymentFeeLoading,
  } = useLoading();
  const {error, clear, setError} = useLoadingError();
  useErrorSnackBar({error, clear});

  const {post} = useFetch();

  useTimeoutEffect(
    () => {
      getDepositFees();
      getPaymentFees();
    },
    [event?.eventId],
    250,
  );

  // const calcAppFee = useCallback(PaymentCalculator.calcApplicationFee, []);

  // const calcStripeFee = useCallback(PaymentCalculator.calcStripeFee, []);

  const getDepositFees = useCallback(async () => {
    if (!event) return setDepositFees(defaultFees);

    startDepositFeeLoading();
    const res = await post<PaymentFeeResponse>('/event/deposit/get', {
      eventId: event.eventId,
    });

    endDepositFeeLoading();
    if (res.err || !res.data)
      return setError(res.err ?? 'Internal Service Error');

    setDepositFees(res.data);
  }, [event?.eventId]);

  const getPaymentFees = useCallback(async () => {
    if (!event) return setDepositFees(defaultFees);

    startPaymentFeeLoading();

    const res = await post<PaymentFeeResponse>(`/event/vendor/payment/get`, {
      eventId: event.eventId,
    });

    endPaymentFeeLoading();
    if (res.err || !res.data)
      return setError(res.err ?? 'Internal service error');

    setPaymentFees(res.data);
  }, [event?.eventId]);

  const initDepositPayment = async ({
    paymentMethodId,
    billingDetails,
  }: InitPaymentParams) => {
    if (!event) return undefined;

    const {data, err} = await post<
      FetchDataWithError<{
        paymentId: string;
        clientSecret: string;
        ephemeralKey: string;
      }>
    >('/event/deposit/init', {
      eventId: event.eventId,
      userId: user.userId,
      paymentMethodId,
      billingDetails,
    });

    if (err) {
      setError(err);
      return undefined;
    }

    if (!data) {
      setError(`Internal Error`);
      return undefined;
    }

    if (data?.err) {
      setError(data.err);
      return undefined;
    }

    return data;
  };

  const initPayment = async ({
    paymentMethodId,
    billingDetails,
  }: InitPaymentParams) => {
    if (!event || !service) return undefined;

    const {data, err} = await post<
      FetchDataWithError<{
        paymentId: string;
        paymentIntentId: string;
        clientSecret: string;
        ephemeralKey: string;
      }>
    >('/event/vendor/payment/init', {
      eventId: event.eventId,
      serviceId: service.serviceId,
      userId: user.userId,
      paymentMethodId,
      billingDetails,
    });

    if (err) {
      setError(err);
      return undefined;
    }

    if (!data) {
      setError(`Internal Error`);
      return undefined;
    }

    if (data?.err) {
      setError(data.err);
      return undefined;
    }

    return data;
  };

  return {
    depositFeeLoading,

    depositFees,
    paymentFees,

    initDepositPayment,
    initPayment,
  };
};

export default useEventPayment;
