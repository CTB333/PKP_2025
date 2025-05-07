import React from 'react';
import {View} from 'react-native';
import STYLES from '../styles';
import useTimeCountdown, {
  UseTimeCountdown,
} from '../hooks/utils/useTimeCountdown';
import {Text} from 'react-native-paper';
import {VariantProp} from 'react-native-paper/lib/typescript/components/Typography/types';

type TimeCountdownPrpps = UseTimeCountdown & {
  variant?: VariantProp<never>;
  bold?: boolean;
};

const TimeCountdown = (props: TimeCountdownPrpps) => {
  const {txt} = useTimeCountdown(props);
  const {bold = true, variant = 'titleLarge'} = props;

  return (
    <View style={[STYLES.row]}>
      <Text
        style={[bold ? STYLES.bold : undefined, STYLES.textCenter]}
        variant={variant}>
        {txt}
      </Text>
    </View>
  );
};

export default TimeCountdown;
