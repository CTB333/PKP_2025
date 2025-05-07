import React from 'react';
import {View} from 'react-native';
import {Switch as PaperSwitch, Text, useTheme} from 'react-native-paper';
import STYLES from '../../styles';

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
      <PaperSwitch
        value={active}
        onValueChange={onChange}
        color={'yellow'}
        thumbColor={
          active ? theme.colors.background : theme.colors.surfaceDisabled
        }
        trackColor={{
          true: theme.colors.primary,
        }}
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
