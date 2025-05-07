import React, {useState} from 'react';
import {View} from 'react-native';
import {BarChart} from 'react-native-chart-kit';
import {Surface, useTheme} from 'react-native-paper';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import STYLES, {ScreenWidth} from '../../styles';

export type GraphData = {
  label: string;
  value: number;
};

type BarGraphProps = {
  data: GraphData[];
};

const BarGraph = ({data}: BarGraphProps) => {
  const [maxVal, setMaxVal] = useState(0);
  const theme = useTheme();
  const {left, right} = useSafeAreaInsets();
  data.forEach(val => {
    if (val.value > maxVal) setMaxVal(val.value);
  });
  return (
    <Surface style={{borderRadius: theme.roundness}} elevation={2}>
      <BarChart
        data={{
          labels: data.map(value => value.label),
          datasets: [
            {
              data: data.map(value => value.value),
            },
          ],
        }}
        width={ScreenWidth - (left + right + 22 * 2)}
        height={220}
        yAxisLabel="$"
        yAxisSuffix=""
        yAxisInterval={25}
        chartConfig={{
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
          decimalPlaces: maxVal >= 1000 ? 0 : 2,

          color: (opacity = 1) => theme.colors.secondary,
          labelColor: (opacity = 1) => theme.colors.secondary,
        }}
        style={{
          ...STYLES.border,
          borderRadius: theme.roundness,
        }}
        withInnerLines={false}
        fromZero
        showBarTops={true}
        showValuesOnTopOfBars={true}
      />
    </Surface>
  );
};

export default BarGraph;
