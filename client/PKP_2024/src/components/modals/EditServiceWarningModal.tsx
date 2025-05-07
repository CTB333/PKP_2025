import React from 'react';
import ModalTemplate, {ExtendModalTemplateProps} from './ModalTemplate';
import {Portal, Text} from 'react-native-paper';
import {ModalHeader} from './ModalHeader';
import STYLES from '../../styles';
import Spacing from '../Spacing';
import Button from '../buttons/Button';

type EditServiceWarningModalProps = ExtendModalTemplateProps & {
  loading: boolean;
  onContinue: (() => void) | (() => Promise<void>);
};

const EditServiceWarningModal = ({
  isVisible,
  onDismiss,

  loading,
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
          Making a modification to this service will cause all previously
          accepted applications to require re-acceptance into their respective
          events. Event organizers will be notified of your modifications and
          re-acceptance will be at their discretion. Applications that are fully
          paid will be exempt from this requirement.{' '}
          <Text variant="titleMedium" style={[STYLES.bold]}>
            Are you sure you wish to continue?
          </Text>
        </Text>

        <Spacing vertical={10} />

        <Button
          text="Update Service"
          disabled={loading}
          loading={loading}
          onPress={onContinue}
        />
      </ModalTemplate>
    </Portal>
  );
};

export default EditServiceWarningModal;
