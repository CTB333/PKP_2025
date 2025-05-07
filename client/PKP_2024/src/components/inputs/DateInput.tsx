import React, {ReactNode} from 'react';
import {View} from 'react-native';
import {TextInput} from 'react-native-paper';
import {
  dateToLocalDateTime,
  dateToLocalTimeString,
  dateToTimeString,
} from '../../utils/toString';
import DateTimePickerModal from 'react-native-modal-datetime-picker';
import useDateInput, {DateInputType} from '../../hooks/components/useDateInput';

type DateInputProps = {
  value: number;
  setValue: (v: number) => void;

  label?: string;
  disabled?: boolean;
  type?: DateInputType;
  rightIcon?: ReactNode;
  leftIcon?: ReactNode;
};

const DateInput = ({
  value,
  setValue,

  label,
  disabled,
  type = 'datetime',
  rightIcon,
  leftIcon,
}: DateInputProps) => {
  const {ref, canFocus, isOpen, isDateMode, onFocus, onConfirm, onCancel} =
    useDateInput({
      value,
      setValue,
      type,
    });

  const valueFormat =
    type === 'date'
      ? dateToLocalDateTime
      : type === 'time'
      ? dateToTimeString
      : dateToLocalTimeString;

  return (
    <View>
      <TextInput
        ref={ref}
        focusable={canFocus}
        disabled={disabled}
        autoCapitalize="none"
        mode="outlined"
        label={label}
        value={valueFormat(new Date(value))}
        onFocus={() => onFocus()}
        right={rightIcon}
        left={leftIcon}
      />

      <DateTimePickerModal
        date={new Date(value)}
        isVisible={isOpen}
        mode={isDateMode ? 'date' : 'time'}
        onConfirm={onConfirm}
        onCancel={onCancel}
        minuteInterval={1}
      />
    </View>
  );
};

export default DateInput;
