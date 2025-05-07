import React from 'react';
import ModalTemplate, {ExtendModalTemplateProps} from './ModalTemplate';
import {Portal, Text} from 'react-native-paper';
import {ModalHeader} from './ModalHeader';
import STYLES from '../../styles';
import {IEvent} from '../../interfaces/event';
import Spacing from '../Spacing';
import Button from '../buttons/Button';

type EventServiceOfferRefundForEditsModalProps = ExtendModalTemplateProps & {
  event: IEvent;
};

const EventServiceOfferRefundForEditsModal = ({
  isVisible,
  event,
  onDismiss,
}: EventServiceOfferRefundForEditsModalProps) => {
  return (
    <Portal>
      <ModalTemplate isVisible={isVisible} onDismiss={onDismiss}>
        <ModalHeader title="Attention" />

        <Text variant="titleSmall" style={[STYLES.textCenter]}>
          {event.title} has been updated with important changes, please review
          the event as they may effect your attendance.
        </Text>

        <Spacing vertical={10} />
        <Button text="Okay" onPress={onDismiss} />
      </ModalTemplate>
    </Portal>
  );
};

export default EventServiceOfferRefundForEditsModal;
