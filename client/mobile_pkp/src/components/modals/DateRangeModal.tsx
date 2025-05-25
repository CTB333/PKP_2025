import React, {useEffect, useState} from 'react';
import ModalTemplate, {ExtendModalTemplateProps} from './ModalTemplate';
import {ModalHeader} from './ModalHeader';
import {Button, Portal, useTheme} from 'react-native-paper';
import DateInput from '../inputs/DateInput';
import Spacing from '../Spacing';
import Switch from '../inputs/Switch';
import Log from '../../utils/log';

type DateRangeModalProps = ExtendModalTemplateProps & {
  startDate: number;
  endDate: number;
  viewAll: boolean;

  setStartDate: (val: number) => void;
  setEndDate: (val: number) => void;
  setViewAll: React.Dispatch<React.SetStateAction<boolean>>;
};

const DateRangeModal = ({
  isVisible,
  startDate,
  endDate,
  viewAll,
  setViewAll,
  setEndDate,
  setStartDate,
  onDismiss,
}: DateRangeModalProps) => {
  const theme = useTheme();

  const [bool, setBool] = useState(false);

  return (
    <Portal>
      <ModalTemplate isVisible={isVisible} onDismiss={onDismiss}>
        <ModalHeader title="Show events between dates" />

        <DateInput
          disabled={viewAll}
          type="date"
          label="Start Date"
          value={startDate}
          setValue={setStartDate}
        />
        <Spacing vertical={10} />
        <DateInput
          disabled={viewAll}
          type="date"
          label="End Date"
          value={endDate}
          setValue={setEndDate}
        />
        <Spacing vertical={10} />
        <Switch
          label="Show All"
          active={viewAll}
          onChange={() => setViewAll(prev => !prev)}
        />
        <Spacing vertical={10} />
        <Button
          mode="outlined"
          textColor={theme.colors.secondary}
          onPress={onDismiss}>
          Close
        </Button>
      </ModalTemplate>
    </Portal>
  );
};

export default DateRangeModal;
