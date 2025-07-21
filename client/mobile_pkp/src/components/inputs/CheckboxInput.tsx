import React from 'react';
import {Platform, TouchableOpacity, View} from 'react-native';
import {Icon, Text, TextProps, useTheme} from 'react-native-paper';
import STYLES from '../../styles';
import CONSTANTS from '../../constants/Constants';
import CheckBox from '@react-native-community/checkbox';
import {AdvancedCheckbox} from 'react-native-advanced-checkbox';

const SIZE = Platform.OS === 'android' ? 35 : 25;

type CheckboxInputProps = {
  checked?: boolean;
  label?: string;
  color?: string;
  textSize?: TextProps<never>['variant'];
  fontWeight?: 'bold' | 'normal';
  disabled?: boolean;

  onPress?: () => void;
};

const CheckboxInput = ({
  checked,
  label,
  color: parentColor,
  textSize = Platform.OS === 'android' ? 'titleLarge' : 'titleMedium',
  fontWeight = 'normal',
  disabled,

  onPress,
}: CheckboxInputProps) => {
  const theme = useTheme();
  const color = disabled
    ? theme.colors.surfaceDisabled
    : parentColor ?? theme.colors.secondary;

  return (
    <TouchableOpacity
      onPress={disabled ? undefined : onPress}
      activeOpacity={onPress && !disabled ? CONSTANTS.activeOpacity : 1}
      style={[
        STYLES.row,
        STYLES.center,
        {justifyContent: 'space-between', width: '100%'},
      ]}>
      <Text style={{color, fontWeight}} variant={textSize}>
        {label}
      </Text>

      <View
        style={[
          STYLES.border,
          STYLES.center,
          {borderRadius: theme.roundness},
          {width: SIZE, height: SIZE},
          checked && {backgroundColor: theme.colors.primary},
        ]}>
        {checked && (
          <Icon
            source={'check-bold'}
            size={SIZE - 5}
            color={theme.colors.background}
          />
        )}
      </View>
    </TouchableOpacity>
  );
};

export default CheckboxInput;
