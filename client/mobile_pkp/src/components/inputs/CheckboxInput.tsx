import React from 'react';
import {TouchableOpacity, View} from 'react-native';
import {Text, TextProps, useTheme} from 'react-native-paper';
import STYLES from '../../styles';
import Spacing from '../Spacing';
import CONSTANTS from '../../constants/Constants';
import CheckBox from '@react-native-community/checkbox';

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
  textSize = 'titleMedium',
  fontWeight = 'normal',
  disabled,

  onPress,
}: CheckboxInputProps) => {
  const theme = useTheme();
  const color = disabled
    ? theme.colors.surfaceDisabled
    : parentColor ?? theme.colors.secondary;

  // return (
  //   <View style={[STYLES.row, STYLES.center, {justifyContent: 'flex-start'}]}>
  //     <Checkbox
  //       value={checked}
  //       color={
  //         disabled
  //           ? theme.colors.surfaceDisabled
  //           : checked
  //           ? theme.colors.primary
  //           : theme.colors.secondary
  //       }
  //       onValueChange={onPress}
  //     />
  //     <Spacing horizontal={15} />
  //     <TouchableOpacity
  //       onPress={disabled ? undefined : onPress}
  //       activeOpacity={onPress && !disabled ? CONSTANTS.activeOpacity : 1}>
  //       <Text style={{color, fontWeight}} variant={textSize}>
  //         {label}
  //       </Text>
  //     </TouchableOpacity>
  //   </View>
  // );

  return (
    <TouchableOpacity
      onPress={disabled ? undefined : onPress}
      activeOpacity={onPress && !disabled ? CONSTANTS.activeOpacity : 1}
      style={[STYLES.row, STYLES.center, {justifyContent: 'flex-start'}]}>
      <CheckBox
        value={checked}
        // color={
        //   disabled
        //     ? theme.colors.surfaceDisabled
        //     : checked
        //     ? theme.colors.primary
        //     : theme.colors.secondary
        // }
        onValueChange={disabled ? undefined : onPress}
      />
      <Spacing horizontal={15} />
      <Text style={{color, fontWeight}} variant={textSize}>
        {label}
      </Text>
    </TouchableOpacity>
  );
};

export default CheckboxInput;
