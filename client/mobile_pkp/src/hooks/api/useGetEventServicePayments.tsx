import React, {useEffect, useState} from 'react';
import useGetPayments from './useGetPayments';
import {IEnlistableService} from '../../interfaces/enlistable';
import {IPayment} from '../../interfaces/payment';
import toString from '../../utils/toString';

type UseGetEventServicePayments = {
  service?: IEnlistableService;
  fireOnNavigate?: boolean;
};

const useGetEventServicePayments = ({
  service,
  fireOnNavigate,
}: UseGetEventServicePayments) => {
  const {payments, loading, error, clearErr, getPayments} = useGetPayments({
    fireOnNavigate: false,
  });
  const [deposit, setDeposit] = useState<IPayment | undefined>(undefined);
  const [vendorPayment, setVendorPayment] = useState<IPayment | undefined>(
    undefined,
  );

  useEffect(() => {
    if (fireOnNavigate) getEventServicePayments();
  }, [service?.depositId, service?.paymentId, fireOnNavigate]);

  useEffect(() => {
    setPayments();
  }, [toString(payments)]);

  const getEventServicePayments = () => {
    if (!service) return;

    const paymentIds = [service.depositId, service.paymentId].filter(
      paymentId => paymentId !== undefined,
    ) as string[];

    getPayments(paymentIds);
  };

  const setPayments = () => {
    if (!service) return;
    if (payments.length == 0) return;

    const deposit = payments.find(
      payment => payment.paymentId === service.depositId,
    );
    const vendorFee = payments.find(
      payment => payment.paymentId === service.paymentId,
    );

    setDeposit(deposit);
    setVendorPayment(vendorFee);
  };

  return {
    deposit,
    vendorPayment,

    loading,
    error,

    getEventServicePayments,
    clearErr,
  };
};

export default useGetEventServicePayments;
