import React from 'react';
import {View} from 'react-native';
import {LineChart} from 'react-native-chart-kit';
import STYLES, {ScreenWidth} from '../../styles';
import {Surface, useTheme} from 'react-native-paper';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {GraphData} from './BarGraph';
import toString from '../../utils/toString';
import {useCommonGraphProps} from '../../hooks/components/useCommonGraphProps';

type LineGraphProps = {
  data: GraphData[];
};

const LineGraph = ({data}: LineGraphProps) => {
  const theme = useTheme();
  const {dims, commonChartConfig} = useCommonGraphProps();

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
        width={dims.width}
        height={dims.height}
        bezier
        yAxisLabel="$"
        yAxisSuffix=""
        yAxisInterval={25}
        // bezier
        chartConfig={{
          ...commonChartConfig,

          decimalPlaces: 0, // optional, defaults to 2dp

          propsForDots: {
            r: '6',
            strokeWidth: '2',
            stroke: theme.colors.primary,
          },
        }}
        style={{
          ...STYLES.border,
          borderRadius: theme.roundness,
        }}
        withInnerLines={false}
        fromZero
      />
    </Surface>
  );
};

export default LineGraph;
