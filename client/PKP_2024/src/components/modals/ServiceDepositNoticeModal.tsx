import React from 'react';
import {Portal, Text, useTheme} from 'react-native-paper';
import ModalTemplate, {ExtendModalTemplateProps} from './ModalTemplate';
import {ModalHeader} from './ModalHeader';
import {IEvent} from '../../interfaces/event';
import STYLES from '../../styles';
import Spacing from '../Spacing';
import Button, {ButtonType} from '../buttons/Button';

type ServiceDepositNoticeModalProps = ExtendModalTemplateProps & {
  event: IEvent;
  onContinue?: () => void;
};

const ServiceDepositNoticeModal = ({
  isVisible,
  event,
  onDismiss,
  onContinue,
}: ServiceDepositNoticeModalProps) => {
  const theme = useTheme();
  return (
    <Portal>
      <ModalTemplate isVisible={isVisible} onDismiss={onDismiss}>
        <ModalHeader title="Application Rules" />

        <Text variant="titleSmall">
          This event requires a deposit to be made before any applications can
          be sent. An{' '}
          <Text style={[STYLES.bold]} variant="titleMedium">
            immediate hold of ${event.vendorDepositCharge}
          </Text>{' '}
          will be placed on your card. If the event organizer chooses to accept
          your service(s) to their event{' '}
          <Text style={[STYLES.bold]} variant="titleMedium">
            another ${event.vendorCharge - event.vendorDepositCharge} hold is
            required{' '}
          </Text>
          will be placed on your card and fullfilled 7 days before the event
          takes place, totaling ${event.vendorCharge}. Once the full amount has
          been paid the organizer will no longer be able to remove your services
          from the event, you however can choose to back out of the event after
          being accepted. If you choose to back out the holds on your card will
          be released back to you, not including any service charge fees
          proccessed.
        </Text>
        <Spacing vertical={5} />
        <Text style={[STYLES.textCenter, STYLES.bold]} variant="titleMedium">
          Are you sure you wish to continue?
        </Text>
        <Spacing vertical={10} />
        <Button text="Continue" onPress={onContinue} />
        <Spacing vertical={10} />
        <Button
          type={ButtonType.Secondary}
          text="I want to miss this opprotunity"
          onPress={onDismiss}
        />
      </ModalTemplate>
    </Portal>
  );
};

export default ServiceDepositNoticeModal;
