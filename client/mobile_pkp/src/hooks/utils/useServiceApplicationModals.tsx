import React from 'react';
import {useModalState} from './useModalState';

const useServiceApplicationModals = () => {
  const {
    isModalOpen: showSelectModal,
    openModal: openSelectModal,
    closeModal: closeSelectModalState,
  } = useModalState();

  const {
    isModalOpen: showApplyWarning,
    openModal: openApplyWarning,
    closeModal: closeApplyWarning,
  } = useModalState();

  const {
    isModalOpen: showDepositNoticeModal,
    openModal: openDepositNoticeModal,
    closeModal: closeDepositNoticeModal,
  } = useModalState();

  // const {
  //   isModalOpen: showPayDepositModal,
  //   openModal: openPayDepositModal,
  //   closeModal: closePayDepositModal,
  // } = useModalState();
  return {
    showSelectModal,
    openSelectModal,
    closeSelectModalState,
    showApplyWarning,
    openApplyWarning,
    closeApplyWarning,
    showDepositNoticeModal,
    openDepositNoticeModal,
    closeDepositNoticeModal,
    // showPayDepositModal,
    // openPayDepositModal,
    // closePayDepositModal,
  };
};

export default useServiceApplicationModals;
