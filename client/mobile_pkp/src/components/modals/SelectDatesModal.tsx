import React from 'react';
import {View, ScrollView} from 'react-native';
import {Portal} from 'react-native-paper';
import STYLES from '../../styles';
import Spacing from '../Spacing';
import EventDate from '../cards/EventDate';
import {ModalHeader} from './ModalHeader';
import ModalTemplate from './ModalTemplate';
import useModalScrollHeight from '../../hooks/utils/useModalScrollHeight';
import {IEventDate} from '../../interfaces/dates';
import Button from '../buttons/Button';

type SelectDatesModalProps = {
  isVisible: boolean;
  close: () => void;

  title?: string;

  dates: IEventDate[];
  chosenDates?: string[];
  submitText?: string;
  onSelect?: (dateId: string) => void;
  onSubmit?: () => void;
};

const SelectDatesModal = ({
  isVisible,
  close,
  title,
  dates,
  chosenDates = [],
  onSelect = () => {},
  submitText,
  onSubmit,
}: SelectDatesModalProps) => {
  const {height, onLayout} = useModalScrollHeight();

  return (
    <Portal>
      <ModalTemplate isVisible={isVisible} onDismiss={close}>
        {title && <ModalHeader title={title} />}
        {title && <Spacing vertical={10} />}

        <View onLayout={onLayout} style={[{height}]}>
          <ScrollView style={[STYLES.height, STYLES.width]}>
            {dates.map((date, index) => {
              const isActive = chosenDates.includes(date.dateId);
              return (
                <EventDate
                  key={date.dateId}
                  isActive={isActive}
                  label={`Day ${index + 1}`}
                  date={date}
                  onPress={() => onSelect(date.dateId)}
                />
              );
            })}
          </ScrollView>
        </View>

        {submitText && <Spacing vertical={10} />}
        {submitText && <Button text={submitText} onPress={onSubmit} />}
      </ModalTemplate>
    </Portal>
  );
};

export default SelectDatesModal;
