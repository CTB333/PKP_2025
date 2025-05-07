import React from 'react';
import {Portal, Text} from 'react-native-paper';
import STYLES from '../../styles';
import Spacing from '../Spacing';
import {ModalHeader} from './ModalHeader';
import ModalTemplate from './ModalTemplate';
import {IEvent} from '../../interfaces/event';
import Button from '../buttons/Button';

type ServiceApplicationWarningModalProps = {
  isVisible: boolean;
  event: IEvent;
  close: () => void;
  onContinue: () => void;
  loading?: boolean;
};

const ServiceApplicationWarningModal = ({
  isVisible,
  event,
  close,
  onContinue,
  loading,
}: ServiceApplicationWarningModalProps) => {
  return (
    <Portal>
      <ModalTemplate isVisible={isVisible} onDismiss={close}>
        <ModalHeader title="Warning" />
        <Text style={[STYLES.textCenter]} variant="titleSmall">
          Updating services that have allready been applied and accepted to the
          event will automatically be removed and{' '}
          <Text variant="titleMedium" style={[STYLES.bold]}>
            {' '}
            will have to be re-accepted
          </Text>{' '}
          to the event with their updated settings.
          {event.vendorsMustPayDeposit
            ? ' If you have allready paid a deposit on a previous application for this event you do not have to pay again. If you are removing your application your deposit will be released within the next 7 buisness days.'
            : ''}
        </Text>
        <Spacing vertical={5} />
        <Text style={[STYLES.textCenter, STYLES.bold]} variant="titleMedium">
          Are you sure you wish to continue?
        </Text>
        <Spacing vertical={10} />
        <Button text="Continue" loading={loading} onPress={onContinue} />
      </ModalTemplate>
    </Portal>
  );
};

export default ServiceApplicationWarningModal;
