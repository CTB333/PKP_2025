import React from 'react';
import {View} from 'react-native';
import STYLES from '../../styles';
import {Text, useTheme} from 'react-native-paper';

type BarGraphTooltipProps = {
  color: string;
  textColor: string;
  text: string;
};

export const BarGraphTooltip = ({
  color,
  text,
  textColor,
}: BarGraphTooltipProps) => {
  const theme = useTheme();
  return (
    <View style={[STYLES.row]}>
      <View
        style={[
          STYLES.center,

          {
            backgroundColor: color,
            paddingVertical: 2,
            paddingHorizontal: 4,
            borderRadius: theme.roundness,
          },
        ]}>
        <Text
          variant="labelSmall"
          style={[{color: textColor, fontWeight: 'bold'}]}>
          {text}
        </Text>
      </View>
    </View>
  );
};
