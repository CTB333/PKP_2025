import {View, Pressable, ScrollView} from 'react-native';
import React from 'react';
import {
  Portal,
  IconButton,
  TextInput,
  Modal,
  useTheme,
  Text,
  Button,
  Chip,
} from 'react-native-paper';
import CONSTANTS from '../../constants/Constants';
import STYLES from '../../styles';
import Spacing from '../Spacing';
import ModalTemplate from '../modals/ModalTemplate';
import useMultiSelect from '../../hooks/components/useMultiSelect';

export type SelectMultiData = {
  value: string;
  label: string;
};

type ISelectMulti = {
  data: SelectMultiData[];
  label: string;
  overflowItemName?: string;
  maxValues?: number;
  inputValue: string;
  values: string[];
  setValue: (v: string[]) => void;
};

const SelectMulti = ({
  data,
  label,
  maxValues,
  overflowItemName,
  inputValue,
  values,
  setValue,
}: ISelectMulti) => {
  const theme = useTheme();
  const {
    inputRef,
    height,
    isFocused,
    inputTextOverflows,
    focus,
    unFocus,
    onLayout,
    onSelect,
    onInputLayout,
    onInputTextLayout,
  } = useMultiSelect({setValue, values, maxValues});

  return (
    <View>
      <TextInput
        ref={inputRef}
        mode="outlined"
        numberOfLines={1}
        multiline={false}
        contentStyle={[{textAlign: 'auto'}]}
        value={
          inputTextOverflows
            ? `${values.length} ${overflowItemName ?? 'item'}${
                values.length > 1 ? 's' : ''
              } selected`
            : inputValue
        }
        label={label}
        onFocus={focus}
        onLayout={onInputLayout}
      />

      {inputTextOverflows && (
        <>
          <ScrollView
            style={{width: '100%', paddingVertical: 10, paddingTop: 5}}
            showsHorizontalScrollIndicator={false}
            horizontal>
            {values.map(value => (
              <Chip
                mode="outlined"
                selectedColor={isFocused ? theme.colors.primary : undefined}
                showSelectedCheck={false}
                style={[{margin: 5}]}
                key={value}>
                {value}
              </Chip>
            ))}
          </ScrollView>
        </>
      )}

      <View
        style={{
          height: 0,
          alignSelf: 'flex-start',
          paddingHorizontal: 15,
        }}>
        <Text
          variant="bodyLarge"
          onLayout={onInputTextLayout}
          style={{
            color: theme.colors.background,
            alignSelf: 'flex-start',
          }}>
          {inputValue}
        </Text>
      </View>

      <Portal>
        <ModalTemplate onDismiss={unFocus} isVisible={isFocused}>
          <View style={[{height}]}>
            <ScrollView>
              <View onLayout={onLayout}>
                {data.map((val, index, arr) => {
                  const isSelected = values.includes(val.value);
                  const isLast = index === arr.length - 1;
                  return (
                    <Pressable
                      onPress={() => onSelect(val.value)}
                      key={val.value}
                      style={({pressed}) => [
                        STYLES.border,
                        {
                          padding: 10,
                          borderRadius: theme.roundness * 2,
                          marginBottom: isLast ? undefined : 15,
                          borderColor:
                            pressed || isSelected
                              ? theme.colors.primary
                              : theme.colors.secondary,
                        },
                      ]}>
                      {({pressed}) => (
                        <Text
                          style={[
                            pressed || isSelected
                              ? {color: theme.colors.primary}
                              : undefined,
                          ]}
                          variant="titleSmall">
                          {val.label}
                        </Text>
                      )}
                    </Pressable>
                  );
                })}
              </View>
            </ScrollView>
          </View>

          <Spacing vertical={15} />

          <View>
            <Button mode="contained" onPress={unFocus}>
              Done
            </Button>
          </View>
        </ModalTemplate>
      </Portal>
    </View>
  );
};

export default SelectMulti;
