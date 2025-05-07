import React, {useState} from 'react';
import {useModalState} from '../utils/useModalState';
import {useUserStore} from '../../stores/useUserStore';
import {ICardDetails} from '../../interfaces/payment';
import useErrorSnackBar from '../snackbar/useErrorSnackBar';
import useSocket from '../utils/useSocket';
import {IUser} from '../../interfaces/user';
import useLoadingError from '../utils/useLoadingError';
import useFetch from '../utils/useFetch';

const usePaymentMethods = () => {
  const modalProps = useModalState();
  const {user, setUser} = useUserStore();

  const {error, clear, setError, loading, startLoad, endLoad} =
    useLoadingError();
  const [selectedMethod, setSelectedMethod] = useState<
    ICardDetails | undefined
  >(undefined);
  const [deleting, setDeleting] = useState<string | undefined>(undefined);

  const errorMsg = useErrorSnackBar({error, clear});
  const {post} = useFetch();

  const submitDefaultCard = async () => {
    if (!selectedMethod) return setError(`Please select a card first`);

    const data = {
      userId: user.userId,
      paymentMethodId: selectedMethod.paymentMethodId,
    };
    startLoad();

    const res = await post<{user: IUser}>(`/user/payment/default`, data);

    endLoad();
    if (res.err || !res.data)
      return setError(res.err ?? 'Internal Service Error');

    setUser(res.data.user);
    modalProps.closeModal();
  };

  const deleteMethod = async (method: ICardDetails) => {
    const data = {userId: user.userId, paymentMethodId: method.paymentMethodId};
    setDeleting(method.paymentMethodId);

    const res = await post<{user: IUser}>(`/user/payment/delete`, data);

    setDeleting(undefined);
    if (res.err || !res.data)
      return setError(res.err ?? 'Internal Service Error');

    setUser(res.data.user);
  };

  const openModal = (method: ICardDetails) => {
    setSelectedMethod(method);
    modalProps.openModal();
  };

  const closeModal = () => {
    setSelectedMethod(undefined);
    modalProps.closeModal();
  };

  const tooManyMethods = () =>
    errorMsg(`Sorry, cannot save more than three cards to an account`);

  const closeAllModals = () => {
    closeModal();
  };

  return {
    user,
    method: selectedMethod,
    loading,
    deleting,
    ...modalProps,

    closeAllModals,
    deleteMethod,
    submitDefaultCard,
    tooManyMethods,
    openModal,
    closeModal,
  };
};

export default usePaymentMethods;
