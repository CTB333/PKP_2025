import React from 'react';
import {View} from 'react-native';
import {Text, useTheme} from 'react-native-paper';
import STYLES from '../../styles';
import PKGSwitch from '@splicer97/react-native-switch';

type SwitchProps = {
  active?: boolean;
  label?: string;
  onLeft?: boolean;
  onChange?: () => void;
};

const Switch = ({active, label, onLeft, onChange}: SwitchProps) => {
  const theme = useTheme();

  return (
    <View
      style={[STYLES.row, STYLES.center, {justifyContent: 'space-between'}]}>
      {!onLeft && label && (
        <Text
          style={[{color: theme.colors.secondary, maxWidth: '75%'}]}
          variant="titleMedium">
          {label}
        </Text>
      )}
      <PKGSwitch
        value={active ?? false}
        onValueChange={() => onChange && onChange()}
        activeColor={theme.colors.primary}
        inactiveColor={theme.colors.secondary}
        circleStyle={{backgroundColor: theme.colors.background}}
      />
      {onLeft && label && (
        <Text
          style={[{color: theme.colors.secondary, maxWidth: '75%'}]}
          variant="titleMedium">
          {label}
        </Text>
      )}
    </View>
  );
};

export default Switch;
