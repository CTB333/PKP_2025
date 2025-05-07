import React from 'react';
import ModalTemplate, {ExtendModalTemplateProps} from './ModalTemplate';
import {Portal, Text} from 'react-native-paper';
import {ModalHeader} from './ModalHeader';
import STYLES from '../../styles';
import Spacing from '../Spacing';
import Button, {ButtonType} from '../buttons/Button';

type EditServiceWarningModalProps = ExtendModalTemplateProps & {
  onContinue: () => void;
};

const ChangesWillNotBeSavedModal = ({
  isVisible,
  onDismiss,
  onContinue,
}: EditServiceWarningModalProps) => {
  return (
    <Portal>
      <ModalTemplate
        onCancel={onDismiss}
        isVisible={isVisible}
        onDismiss={onDismiss}>
        <ModalHeader title="Warning" />

        <Text style={[STYLES.textCenter]} variant="titleSmall">
          Going back will cause your changes to not be saved.
        </Text>
        <Text style={[STYLES.textCenter, STYLES.bold]} variant="titleMedium">
          Are you sure you wish to go back?
        </Text>

        <Spacing vertical={10} />
        <Button type={ButtonType.Primary} text="Yes" onPress={onContinue} />
      </ModalTemplate>
    </Portal>
  );
};

export default ChangesWillNotBeSavedModal;
