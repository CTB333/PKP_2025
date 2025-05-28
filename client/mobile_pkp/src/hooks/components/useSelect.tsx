import React, {useRef, useState} from 'react';
import {LayoutChangeEvent, TextInput} from 'react-native';
import useTimeout from '../utils/useTimeout';

type UseSelectProps = {
  value: string;
  setValue: (v: string) => void;
};

export const useSelect = ({value, setValue}: UseSelectProps) => {
  const inputRef = useRef<TextInput>(null);

  const [isFocused, setIsFocused] = useState(false);
  const [listHeight, setListHeight] = useState(1000);

  const {run: focusModel} = useTimeout(() => {
    if (inputRef.current) inputRef.current.focus();
  }, 250);

  const onSelect = (val: string) => {
    setValue(val);
    unFocus();
  };

  const focus = () => {
    setIsFocused(true);
    focusModel();
  };

  const unFocus = () => {
    setIsFocused(false);
    if (inputRef.current) inputRef.current.blur();
  };

  const onLayout = ({
    nativeEvent: {
      layout: {height},
    },
  }: LayoutChangeEvent) => {
    setListHeight(height);
  };

  const height = isFocused ? Math.min(350, listHeight + 30) : 0;

  return {
    inputRef,
    isFocused,
    height,

    focus,
    unFocus,
    onLayout,
    onSelect,
  };
};
