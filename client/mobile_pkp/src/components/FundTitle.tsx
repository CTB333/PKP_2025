import React from 'react';
import {View} from 'react-native';
import {Text, useTheme} from 'react-native-paper';
import STYLES from '../styles';

type FundTitleProps = {
  amount: number;
  title?: string;
  subtitle?: string;
  large?: boolean;
};

const FundTitle = ({amount, title, subtitle, large}: FundTitleProps) => {
  const theme = useTheme();
  return (
    <View style={[STYLES.center]}>
      <Text
        style={[STYLES.bold, {color: theme.colors.secondary}]}
        variant={large ? 'headlineMedium' : 'titleLarge'}>
        ${amount.toFixed(2)}
      </Text>
      {title && (
        <Text
          style={[{color: theme.colors.surfaceDisabled}]}
          variant={large ? 'titleLarge' : 'bodyMedium'}>
          {title}
        </Text>
      )}
      {subtitle && (
        <Text
          style={[{color: theme.colors.surfaceDisabled}]}
          variant={large ? 'bodyMedium' : 'bodySmall'}>
          {subtitle}
        </Text>
      )}
    </View>
  );
};

export default FundTitle;
