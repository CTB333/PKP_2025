import React, {useEffect, useState} from 'react';
import {useModalState} from '../utils/useModalState';
import {useUserStore} from '../../stores/useUserStore';
import useFetch from '../utils/useFetch';
import useLoadingError from '../utils/useLoadingError';
import {IPayment} from '../../interfaces/payment';
import useErrorSnackBar from '../snackbar/useErrorSnackBar';
import {useLoading} from '../utils/useLoading';
import useSuccessSnackBar from '../snackbar/useSuccessSnackBar';
import usePayoutFundsGraph from '../utils/usePayoutFundsGraph';
import {IUser} from '../../interfaces/user';

const usePayoutFundsPage = () => {
  const {user, setUser} = useUserStore();

  const successMsg = useSuccessSnackBar();

  const {
    isModalOpen: showSignUpModal,
    openModal: openSignUpModal,
    closeModal: closeSignUpModal,
  } = useModalState();

  const {loading: paymentsLoading, setLoading: setPaymentsLoading} =
    useLoading();
  const {loading: transferLoading, setLoading: setTransferLoading} =
    useLoading();

  const {error, setError, clear} = useLoadingError();
  useErrorSnackBar({error, clear});

  // const [allPayments, setAllPayments] = useState<IPayment[]>([]);
  const [availablePayments, setAvailablePayments] = useState<IPayment[]>([]);
  const [pendingPayments, setPendingPayments] = useState<IPayment[]>([]);
  const [collectedPayments, setCollectedPayments] = useState<IPayment[]>([]);
  const [balances, setBalances] = useState<{
    available: number;
    pending: number;
  }>({available: 0, pending: 0});

  const {post} = useFetch();

  const graphState = usePayoutFundsGraph({
    allPayments: pendingPayments
      .concat(availablePayments)
      .concat(collectedPayments),
  });

  useEffect(() => {
    if (user.payoutInfo.isValid) {
      getEventPayments();
      return;
    }

    if (showSignUpModal) return;

    openSignUpModal();
  }, []);

  const getEventPayments = async () => {
    setPaymentsLoading(true);

    const response = await post<{
      availablePayments: IPayment[];
      pendingPayments: IPayment[];
      collectedPayments: IPayment[];
      available: number;
      pending: number;
    }>('/payment/get/events', {eventIds: user.events, userId: user.userId});

    setPaymentsLoading(false);
    if (response.err || !response.data)
      return setError(response.err ?? `Internal service error`);

    setCollectedPayments(response.data.collectedPayments);
    setAvailablePayments(response.data.availablePayments);
    setPendingPayments(response.data.pendingPayments);
    setBalances({
      available: response.data.available,
      pending: response.data.pending,
    });
  };

  const transferFunds = async () => {
    if (availablePayments.length === 0)
      return setError(`There are no funds available to payout yet`);

    setTransferLoading(true);

    const res = await post<{
      user: IUser;
    }>('/payment/payout', {
      paymentIds: availablePayments.map(payment => payment.paymentId),
      userId: user.userId,
    });

    setTransferLoading(false);
    if (res.err || !res.data)
      return setError(res.err ?? 'Internal service error');

    await getEventPayments();

    // TODO: Listen for stripe payout event then update the user and show message
    setUser(res.data.user);
    successMsg(`Funds have been transfered to your bank`);
  };

  const closeAllModals = () => {
    closeSignUpModal();
  };

  return {
    graphState,

    transferLoading,
    paymentsLoading,
    balances,

    showSignUpModal,
    openSignUpModal,
    closeSignUpModal,

    getEventPayments,
    transferFunds,

    closeAllModals,
  };
};

export default usePayoutFundsPage;
