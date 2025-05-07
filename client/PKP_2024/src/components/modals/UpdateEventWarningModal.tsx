import React from 'react';
import {Portal, Text} from 'react-native-paper';
import ModalTemplate, {ExtendModalTemplateProps} from './ModalTemplate';
import {ModalHeader} from './ModalHeader';
import STYLES from '../../styles';
import Spacing from '../Spacing';
import Button from '../buttons/Button';

type UpdateEventWarningModalProps = ExtendModalTemplateProps & {
  onContinue: () => void;
};

const UpdateEventWarningModal = ({
  isVisible,
  onContinue,
  onDismiss,
}: UpdateEventWarningModalProps) => {
  return (
    <Portal>
      <ModalTemplate
        isVisible={isVisible}
        onDismiss={onDismiss}
        onCancel={onDismiss}>
        <ModalHeader title="Warning" />

        <Text variant="titleSmall" style={[STYLES.textCenter]}>
          Updating your events location or dates will give all previously
          applied vendors the option to rescind their application and refund any
          collected fees.
          <Text variant="titleMedium" style={[STYLES.bold]}>
            Are you sure you wish to continue?
          </Text>
        </Text>

        <Spacing vertical={10} />
        <Button text="Yes" onPress={onContinue} />
      </ModalTemplate>
    </Portal>
  );
};

export default UpdateEventWarningModal;
