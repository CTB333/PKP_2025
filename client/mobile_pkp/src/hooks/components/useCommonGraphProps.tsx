import React from 'react';
import {ScreenWidth} from '../../styles';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {useTheme} from 'react-native-paper';

export const useCommonGraphProps = () => {
  const theme = useTheme();
  const {left, right} = useSafeAreaInsets();

  const commonChartConfig = {
    backgroundColor: theme.colors.background,
    backgroundGradientFrom: theme.colors.background,
    backgroundGradientTo: theme.colors.background,

    fillShadowGradient: theme.colors.primary,
    fillShadowGradientFrom: theme.colors.primary,
    fillShadowGradientTo: theme.colors.primary,
    fillShadowGradientOpacity: 1,
    fillShadowGradientFromOpacity: 1,
    fillShadowGradientToOpacity: 0.25,

    barPercentage: 1,

    color: (opacity = 1) => theme.colors.secondary,
    labelColor: (opacity = 1) => theme.colors.secondary,
  };
  return {
    dims: {
      width: ScreenWidth - (left + right + 22 * 2),
      height: 220,
    },
    commonChartConfig,
  };
};
