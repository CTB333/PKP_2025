import {View, Text, TextInput, LayoutChangeEvent} from 'react-native';
import React, {useRef, useState} from 'react';
import useTimeout from '../utils/useTimeout';

type UseMultiSelect = {
  maxValues?: number;
  values: string[];
  setValue: (v: string[]) => void;
};

const useMultiSelect = ({values, maxValues, setValue}: UseMultiSelect) => {
  const inputRef = useRef<TextInput>(null);

  const [listHeight, setListHeight] = useState(1000);
  const [isFocused, setIsFocused] = useState(false);

  const {run: focusModel} = useTimeout(() => {
    if (inputRef.current) inputRef.current.focus();
  }, 250);

  const updateValue = (v: string) => {
    const index = values.findIndex(val => val === v);
    let newValues = [...values];
    if (index === -1) {
      if (maxValues !== undefined && values.length >= maxValues) return;
      newValues.push(v);
    } else newValues = newValues.filter(val => val !== v);
    setValue(newValues);
  };

  const onSelect = (v: string) => {
    updateValue(v);
  };

  const onLayout = ({
    nativeEvent: {
      layout: {height},
    },
  }: LayoutChangeEvent) => {
    setListHeight(height);
  };

  const focus = () => {
    setIsFocused(true);
    focusModel();
  };

  const unFocus = () => {
    setIsFocused(false);
    if (inputRef.current) inputRef.current.blur();
  };

  const height = isFocused ? Math.min(250, listHeight) : 0;

  return {
    onLayout,
    focus,
    unFocus,
    onSelect,
    height,
    isFocused,
    inputRef,
  };
};

export default useMultiSelect;
