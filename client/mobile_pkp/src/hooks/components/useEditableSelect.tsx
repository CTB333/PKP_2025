import {View, Text, TextInput, LayoutChangeEvent} from 'react-native';
import React, {useRef, useState} from 'react';
import useTimeout from '../utils/useTimeout';

type UseEditableSelect = {
  setValue: (v: string) => void;
  setModalValue: (v: string) => void;
  onModalOpen?: () => void;
};

const useEditableSelect = ({
  setValue,
  setModalValue,
  onModalOpen,
}: UseEditableSelect) => {
  const inputRef = useRef<TextInput>(null);
  const modalInput = useRef<TextInput>(null);

  const [listHeight, setListHeight] = useState(1000);
  const [isFocused, setIsFocused] = useState(false);

  const {run: focusModel} = useTimeout(() => {
    if (modalInput.current) modalInput.current.focus();
  }, 250);

  const onSelect = (v: string) => {
    setValue(v);
    setModalValue(v);
    unFocus();
  };

  const onLayout = ({
    nativeEvent: {
      layout: {height},
    },
  }: LayoutChangeEvent) => {
    setListHeight(height);
  };

  const focus = () => {
    if (onModalOpen) onModalOpen();
    setIsFocused(true);
    focusModel();
  };

  const unFocus = () => {
    setIsFocused(false);
    if (modalInput.current) modalInput.current.blur();
  };

  const height = isFocused ? Math.min(250, listHeight) : 0;

  return {
    inputRef,
    modalInput,
    listHeight,
    isFocused,
    height,

    onLayout,
    focus,
    unFocus,
    onSelect,
  };
};

export default useEditableSelect;
