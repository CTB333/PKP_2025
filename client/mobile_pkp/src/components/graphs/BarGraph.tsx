import React, {useState} from 'react';
import {View} from 'react-native';
import {BarChart} from 'react-native-chart-kit';
import {Surface, useTheme} from 'react-native-paper';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import STYLES, {ScreenWidth} from '../../styles';
import {useCommonGraphProps} from '../../hooks/components/useCommonGraphProps';

export type GraphData = {
  label: string;
  value: number;
};

type BarGraphProps = {
  data: GraphData[];
};

const BarGraph = ({data}: BarGraphProps) => {
  const theme = useTheme();
  const {dims, commonChartConfig} = useCommonGraphProps();

  const [maxVal, setMaxVal] = useState(0);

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
        width={dims.width}
        height={dims.height}
        yAxisLabel="$"
        yAxisSuffix=""
        yAxisInterval={25}
        chartConfig={{
          ...commonChartConfig,

          decimalPlaces: maxVal >= 1000 ? 0 : 2,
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
