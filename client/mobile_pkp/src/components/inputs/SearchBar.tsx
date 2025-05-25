import React from 'react';
import {
  InputModeOptions,
  KeyboardTypeOptions,
  NativeSyntheticEvent,
  ReturnKeyTypeOptions,
  TextInput as RNTextInput,
  TextInputProps,
  TextInputSubmitEditingEventData,
} from 'react-native';
import {TextInput} from 'react-native-paper';

type SearchBarProps = {
  inputRef?: (ref: RNTextInput) => void;

  value: string;
  setValue: (v: string) => void;

  placeHolder?: string;
  inputMode?: InputModeOptions;
  autoCapitalize?: TextInputProps['autoCapitalize'];
  keyboardType?: KeyboardTypeOptions;
  returnKeyType?: ReturnKeyTypeOptions;
  hidden?: boolean;

  onKeyPress?: (
    e?: NativeSyntheticEvent<TextInputSubmitEditingEventData>,
  ) => void;
  onIconPress?: () => void;
};

const SearchBar = ({
  value,
  placeHolder,
  inputMode,
  autoCapitalize,
  returnKeyType,
  keyboardType,
  setValue,
  onKeyPress,
  inputRef,
  onIconPress,
}: SearchBarProps) => {
  return (
    <TextInput
      right={<TextInput.Icon icon={'magnify'} onPress={onIconPress} />}
      ref={inputRef}
      inputMode={inputMode}
      autoCapitalize={autoCapitalize}
      autoCorrect={false}
      mode="outlined"
      keyboardType={keyboardType}
      returnKeyType={returnKeyType}
      label={placeHolder}
      value={value}
      onChangeText={setValue}
      onEndEditing={onKeyPress}
    />
  );
};

export default SearchBar;
