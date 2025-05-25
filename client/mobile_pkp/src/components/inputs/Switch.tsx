import React, {useEffect} from 'react';
import {View} from 'react-native';
import {Text, useTheme} from 'react-native-paper';
import STYLES from '../../styles';
import Log from '../../utils/log';
import {Switch as PKGSwitch} from 'react-native-switch';

type SwitchProps = {
  active?: boolean;
  label?: string;
  onLeft?: boolean;
  onChange?: () => void;
};

const Switch = ({active, label, onLeft, onChange}: SwitchProps) => {
  const theme = useTheme();

  useEffect(() => {
    Log.space(`Switch Input: ${active}`);
  }, [active]);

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
        value={active}
        disabled={false}
        onValueChange={onChange}
        renderActiveText={false}
        renderInActiveText={false}
        switchWidthMultiplier={1.8}
        backgroundActive={theme.colors.primary}
        backgroundInactive={'gray'}
        circleActiveColor={theme.colors.background}
        circleInActiveColor={theme.colors.background}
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
