import React from 'react';
import ModalTemplate, {ExtendModalTemplateProps} from './ModalTemplate';
import {Portal} from 'react-native-paper';
import {ModalHeader} from './ModalHeader';
import {ICardDetails} from '../../interfaces/payment';
import PaymentMethodCard from '../cards/PaymentMethodCard';
import Spacing from '../Spacing';
import Button from '../buttons/Button';

type SetDefaultPaymentMethodModalProps = ExtendModalTemplateProps & {
  method?: ICardDetails;
  loading?: boolean;
  onConfirm?: () => void;
};

const SetDefaultPaymentMethodModal = ({
  isVisible,
  method,
  loading,
  onDismiss,
  onConfirm,
}: SetDefaultPaymentMethodModalProps) => {
  return (
    <Portal>
      <ModalTemplate
        isVisible={isVisible}
        onDismiss={onDismiss}
        onCancel={onDismiss}>
        <ModalHeader title="Payment Method" />

        <Spacing vertical={10} />
        {method && <PaymentMethodCard method={method} />}
        <Spacing vertical={15} />
        <Button
          text={method?.default ? 'Default method' : 'Set as Default'}
          disabled={method?.default}
          loading={loading}
          onPress={onConfirm}
        />
      </ModalTemplate>
    </Portal>
  );
};

export default SetDefaultPaymentMethodModal;
