import React from 'react';
import {Portal, Text} from 'react-native-paper';
import ModalTemplate, {ExtendModalTemplateProps} from './ModalTemplate';
import {ModalHeader} from './ModalHeader';
import STYLES from '../../styles';
import Spacing from '../Spacing';
import Button from '../buttons/Button';

type PayoutSignUpModalProps = ExtendModalTemplateProps & {
  onComplete: () => void;
};

const PayoutSignUpModal = ({
  isVisible,
  onDismiss,
  onComplete,
}: PayoutSignUpModalProps) => {
  return (
    <Portal>
      <ModalTemplate
        isVisible={isVisible}
        onDismiss={onDismiss}
        onCancel={onDismiss}>
        <ModalHeader title="Warning" />

        <Text style={[STYLES.textCenter]} variant="titleSmall">
          To accept payments from your customers some extra information is
          required to complete your account.
        </Text>

        <Spacing vertical={10} />
        <Button text="Okay" onPress={onComplete} />
      </ModalTemplate>
    </Portal>
  );
};

export default PayoutSignUpModal;
