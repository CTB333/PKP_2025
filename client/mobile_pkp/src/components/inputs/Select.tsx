import React, {useState} from 'react';
import {View, ScrollView, Pressable} from 'react-native';
import {Portal, Text, TextInput, useTheme} from 'react-native-paper';
import STYLES from '../../styles';
import ModalTemplate from '../modals/ModalTemplate';
import {useSelect} from '../../hooks/components/useSelect';
import {ModalHeader} from '../modals/ModalHeader';

export type SelectData = {
  value: string;
  label: string;
};

type ISelect = {
  data: SelectData[];
  label: string;
  value: string;
  setValue: (v: string) => void;
};

const Select = ({data, label, value, setValue}: ISelect) => {
  const theme = useTheme();

  const {inputRef, isFocused, height, onSelect, onLayout, focus, unFocus} =
    useSelect({
      value,
      setValue,
    });

  return (
    <View>
      <TextInput
        ref={inputRef}
        mode="outlined"
        numberOfLines={1}
        multiline={false}
        contentStyle={[{textAlign: 'auto'}]}
        value={value}
        label={label}
        onFocus={focus}
      />

      <Portal>
        <ModalTemplate
          onCancel={unFocus}
          onDismiss={unFocus}
          isVisible={isFocused}>
          <ModalHeader title="" />
          <View style={[{height}]}>
            <ScrollView>
              <View onLayout={onLayout}>
                {data.map((val, index, arr) => {
                  const isSelected = val.value === value;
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

          {/* <Spacing vertical={15} /> */}

          {/* <View>
            <Button mode="contained" onPress={unFocus}>
              Done
            </Button>
          </View> */}
        </ModalTemplate>
      </Portal>
    </View>
  );
};

export default Select;
