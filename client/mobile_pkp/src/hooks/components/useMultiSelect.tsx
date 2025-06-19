import {View, Text, TextInput, LayoutChangeEvent} from 'react-native';
import React, {useRef, useState} from 'react';
import useTimeout from '../utils/useTimeout';
import useTimeoutEffect from '../utils/useTimeoutEffect';

type UseMultiSelect = {
  maxValues?: number;
  values: string[];
  setValue: (v: string[]) => void;
};

const INPUT_PADDING_LEFT = 15;

const useMultiSelect = ({values, maxValues, setValue}: UseMultiSelect) => {
  const inputRef = useRef<TextInput>(null);

  const [listHeight, setListHeight] = useState(1000);
  const [isFocused, setIsFocused] = useState(false);
  const [inputWidth, setInputWidth] = useState(0);
  const [inputTextWidth, setInputTextWidth] = useState(0);

  const inputTextOverflows =
    inputTextWidth >= inputWidth - INPUT_PADDING_LEFT * 2;

  const {run: focusModel} = useTimeout(() => {
    if (inputRef.current) inputRef.current.focus();
  }, 250);

  // useTimeoutEffect(() => {
  //   console.log(`Width Changed`);
  //   console.log(`Input Width: ${inputWidth - INPUT_PADDING_LEFT * 2}`);
  //   console.log(`Input Text Width: ${inputTextWidth}`);
  //   console.log(
  //     `Text Width >= Input Width: ${
  //       inputTextWidth >= inputWidth - INPUT_PADDING_LEFT * 2
  //     }`,
  //   );
  //   console.log(``);
  // }, [inputTextWidth, inputWidth]);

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

  const onInputLayout = ({
    nativeEvent: {
      layout: {width},
    },
  }: LayoutChangeEvent) => {
    setInputWidth(width);
  };

  const onInputTextLayout = ({
    nativeEvent: {
      layout: {width},
    },
  }: LayoutChangeEvent) => {
    setInputTextWidth(width);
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
    onInputLayout,
    onInputTextLayout,
    focus,
    unFocus,
    onSelect,
    height,
    isFocused,
    inputRef,
    inputTextOverflows,
  };
};

export default useMultiSelect;
