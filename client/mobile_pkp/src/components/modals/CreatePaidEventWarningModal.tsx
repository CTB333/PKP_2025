import React from 'react';
import {Portal, Text} from 'react-native-paper';
import ModalTemplate, {ExtendModalTemplateProps} from './ModalTemplate';
import {ModalHeader} from './ModalHeader';
import STYLES from '../../styles';
import Spacing from '../Spacing';
import Button, {ButtonType} from '../buttons/Button';

type CreatePaidEventWarningModalProps = ExtendModalTemplateProps & {
  onContinue: () => void;
};

// DEPRECIATED CAN BE REMOVED
const CreatePaidEventWarningModal = ({
  isVisible,
  onDismiss,
  onContinue,
}: CreatePaidEventWarningModalProps) => {
  return (
    <Portal>
      <ModalTemplate
        isVisible={isVisible}
        onDismiss={onDismiss}
        onCancel={onDismiss}>
        <ModalHeader title="Warning" />

        <Text variant="titleSmall" style={[STYLES.textCenter]}>
          All details of your event can be updated at a later time except for
          the fees required for vendors to join.{' '}
          <Text variant="titleMedium" style={[STYLES.textCenter, STYLES.bold]}>
            Are you sure that this is the price point you wish vendors to pay to
            enter your event?
          </Text>
        </Text>

        <Spacing vertical={10} />
        <Button type={ButtonType.Primary} text="Yes" onPress={onContinue} />
      </ModalTemplate>
    </Portal>
  );
};

export default CreatePaidEventWarningModal;
