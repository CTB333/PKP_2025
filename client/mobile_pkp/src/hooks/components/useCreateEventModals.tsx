import React from 'react';
import {useModalState} from '../utils/useModalState';

export const useCreateEventModals = () => {
  const {
    isModalOpen: showPaidEventWarning,
    openModal: openPaidEventWarning,
    closeModal: closePaidEventWarning,
  } = useModalState();

  const {
    isModalOpen: showEditEventWarning,
    openModal: openEditEventWarning,
    closeModal: closeEditEventWarning,
  } = useModalState();

  const {
    isModalOpen: showPayoutSignUpModal,
    openModal: openPayoutSignUpModal,
    closeModal: closePayoutSignUpModal,
  } = useModalState();

  return {
    showPaidEventWarning,
    openPaidEventWarning,
    closePaidEventWarning,

    showEditEventWarning,
    openEditEventWarning,
    closeEditEventWarning,

    showPayoutSignUpModal,
    openPayoutSignUpModal,
    closePayoutSignUpModal,
  };
};
