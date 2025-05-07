import React, {ReactNode} from 'react';
import {BaseInputProps} from './FormInput';
import {TextInput} from 'react-native-paper';

type InputProps = BaseInputProps & {
  value: string;
  setValue: (val: string) => void;

  right?: ReactNode;
};

const Input = ({
  inputRef,
  autoCapitalize,
  inputMode,
  placeHolder,
  value,
  hidden,
  keyboardType,
  maxHeight,
  multiLine,
  returnKeyType,
  right,
  secure,
  disabled,
  onKeyPress,
  setValue,
}: InputProps) => {
  return (
    <TextInput
      disabled={disabled}
      ref={inputRef}
      autoCapitalize={autoCapitalize ?? 'none'}
      inputMode={inputMode}
      mode="outlined"
      label={placeHolder}
      value={value}
      onChangeText={setValue}
      onEndEditing={onKeyPress}
      multiline={multiLine}
      keyboardType={keyboardType}
      returnKeyType={returnKeyType}
      secureTextEntry={secure}
      style={[
        multiLine ? {maxHeight: maxHeight ?? 200, minHeight: 100} : undefined,
        hidden ? {display: 'none'} : undefined,
      ]}
      right={right}
    />
  );
};

export default Input;
