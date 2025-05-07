import React, {useRef, useState} from 'react';
import {TextInput} from 'react-native';

export type DateInputType = 'date' | 'time' | 'datetime';

export enum DateMode {
  Date = 'date',
  Time = 'time',
  Closed = 'closed',
}

type UseDateInput = {
  value: number;
  setValue: (v: number) => void;
  type: DateInputType;
};

const useDateInput = ({type, setValue}: UseDateInput) => {
  const ref = useRef<TextInput>(null);

  const [mode, setMode] = useState<DateMode>(DateMode.Closed);
  const [canFocus, setCanFocus] = useState(true);

  const toDateMode = () => setMode(DateMode.Date);
  const toTimeMode = () => setMode(DateMode.Time);
  const toClosedMode = () => setMode(DateMode.Closed);

  const blurInput = () => {
    if (!ref.current) return;
    setCanFocus(false);
    const current = ref.current;
    current.blur();
    setTimeout(() => setCanFocus(true), 500);
  };

  const onFocus = () => {
    if (!canFocus) return blurInput();
    toDateMode();
  };

  const onConfirm = (date: Date) => {
    setValue(date.getTime());

    if (type === 'date' || mode === DateMode.Time) {
      blurInput();
      toClosedMode();
    } else toTimeMode();
  };

  const onCancel = () => {
    blurInput();
    setMode(DateMode.Closed);
  };

  return {
    ref,
    canFocus,
    isOpen: mode !== DateMode.Closed,
    isDateMode: mode === DateMode.Date,
    isTimeMode: mode === DateMode.Time,

    onFocus,
    onConfirm,
    onCancel,
  };
};

export default useDateInput;
