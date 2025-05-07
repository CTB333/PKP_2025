import React from 'react';
import ModalTemplate, {ExtendModalTemplateProps} from './ModalTemplate';
import {Divider, Portal, useTheme} from 'react-native-paper';
import {ModalHeader} from './ModalHeader';
import Spacing from '../Spacing';
import {View} from 'react-native';
import CheckoutItem from '../CheckoutItem';
import {CalculatedPayment} from '../../utils/paymentCalculator';
import Button, {ButtonType} from '../buttons/Button';

type ServicePayDepositModalProps = ExtendModalTemplateProps & {
  onContinue?: () => void;
  loading?: boolean;

  pricing?: CalculatedPayment;
};

const ServicePayDepositModal = ({
  isVisible,
  loading,
  pricing,

  onDismiss,
  onContinue,
}: ServicePayDepositModalProps) => {
  const theme = useTheme();
  return (
    <Portal>
      <ModalTemplate isVisible={isVisible} onDismiss={onDismiss}>
        <ModalHeader title="Checkout" />

        {pricing && (
          <View>
            <CheckoutItem title="Deposit price" price={pricing.amount} />
            <Spacing vertical={10} />

            <CheckoutItem title="Processing fee" price={pricing.fee} />
            <Spacing vertical={10} />

            <Divider />
            <Spacing vertical={10} />

            <CheckoutItem bold title="Subtotal" price={pricing.total} />
            <Spacing vertical={15} />
          </View>
        )}

        <Button
          text="Enter Payment Info"
          disabled={loading}
          loading={loading}
          onPress={onContinue}
        />
        <Spacing vertical={10} />
        <Button
          type={ButtonType.Error}
          text="Cancel"
          icon="cancel"
          onPress={onDismiss}
        />
      </ModalTemplate>
    </Portal>
  );
};

export default ServicePayDepositModal;
