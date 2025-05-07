import {
  KeyboardTypeOptions,
  ReturnKeyTypeOptions,
  TextInput as RNTextInput,
  NativeSyntheticEvent,
  TextInputSubmitEditingEventData,
  InputModeOptions,
} from 'react-native';
import React from 'react';
import {TextInput, TextInputProps} from 'react-native-paper';
import {
  Control,
  Controller,
  FieldValues,
  Path,
  RegisterOptions,
} from 'react-hook-form';

export type BaseInputProps = {
  inputRef?: (ref: RNTextInput) => void;

  inputMode?: InputModeOptions;
  placeHolder?: string;
  multiLine?: boolean;
  autoCapitalize?: TextInputProps['autoCapitalize'];
  keyboardType?: KeyboardTypeOptions;
  returnKeyType?: ReturnKeyTypeOptions;
  hidden?: boolean;
  maxHeight?: number;
  secure?: boolean;
  disabled?: boolean;
  onKeyPress?: (
    e?: NativeSyntheticEvent<TextInputSubmitEditingEventData>,
  ) => void;
};

export type FormInputProps<T extends FieldValues> = BaseInputProps & {
  name: Path<T>;
  control: Control<T>;
  rules?: Omit<
    RegisterOptions<T, Path<T>>,
    'valueAsNumber' | 'valueAsDate' | 'setValueAs' | 'disabled'
  >;
};

const FormInput = <T extends FieldValues>({
  inputRef,

  name,
  placeHolder,
  inputMode,
  multiLine,
  autoCapitalize,
  keyboardType = 'ascii-capable',
  returnKeyType = multiLine ? 'default' : 'next',
  hidden,
  maxHeight,
  onKeyPress,

  control,
  rules = {
    required: `Missing ${placeHolder ? placeHolder.toLowerCase() : name}`,
  },
}: FormInputProps<T>) => {
  return (
    <Controller
      rules={rules}
      control={control}
      name={name}
      render={({field: {onChange, onBlur, value}}) => (
        <TextInput
          ref={inputRef}
          autoCapitalize={autoCapitalize ?? 'none'}
          inputMode={inputMode}
          mode="outlined"
          label={placeHolder ?? name}
          value={value}
          onBlur={onBlur}
          onChangeText={onChange}
          onEndEditing={onKeyPress}
          multiline={multiLine}
          keyboardType={keyboardType}
          returnKeyType={returnKeyType}
          style={[
            multiLine
              ? {maxHeight: maxHeight ?? 200, minHeight: 100}
              : undefined,
            hidden ? {display: 'none'} : undefined,
          ]}
        />
      )}
    />
  );
};

export default FormInput;
