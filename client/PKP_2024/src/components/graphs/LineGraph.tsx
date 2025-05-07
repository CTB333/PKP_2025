import React from 'react';
import {View} from 'react-native';
import {LineChart} from 'react-native-chart-kit';
import STYLES, {ScreenWidth} from '../../styles';
import {Surface, useTheme} from 'react-native-paper';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {GraphData} from './BarGraph';
import toString from '../../utils/toString';

type LineGraphProps = {
  data: GraphData[];
};

const LineGraph = ({data}: LineGraphProps) => {
  const theme = useTheme();
  const {left, right} = useSafeAreaInsets();

  return (
    <Surface style={{borderRadius: theme.roundness}} elevation={2}>
      <LineChart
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
        bezier
        yAxisLabel="$"
        yAxisSuffix=""
        yAxisInterval={25}
        // bezier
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
          decimalPlaces: 0, // optional, defaults to 2dp

          color: (opacity = 1) => theme.colors.secondary,
          labelColor: (opacity = 1) => theme.colors.secondary,
          style: {
            // ...STYLES.border,
          },
          propsForBackgroundLines: {},
          propsForDots: {
            r: '6',
            strokeWidth: '2',
            stroke: theme.colors.primary,
          },
        }}
        style={{
          ...STYLES.border,
          // borderWidth: 2,
          borderRadius: theme.roundness,
        }}
        // flatColor={true}
        // horizontalLabelRotation={5}
        // verticalLabelRotation={5}
        withInnerLines={false}
        fromZero
        // showBarTops={true}
        // showValuesOnTopOfBars={true}
      />
    </Surface>
  );
};

export default LineGraph;
