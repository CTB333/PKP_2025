import React, {useState} from 'react';
import {BarChart, stackDataItem} from 'react-native-gifted-charts';
import {useCommonGraphProps} from '../../hooks/components/useCommonGraphProps';
import STYLES from '../../styles';
import {Surface, Text, useTheme} from 'react-native-paper';
import {View, ViewStyle} from 'react-native';
import {useGraphStepValue} from '../../hooks/utils/useGraphStepValue';
import Spacing from '../Spacing';
import {removeHexOpacity} from '../../utils/colors';
import toString from '../../utils/toString';
import {StackedBarChartData} from 'react-native-chart-kit/dist/StackedBarChart';
import CONSTANTS from '../../constants/Constants';
import {BarGraphTooltip} from './BarGraphTooltip';
import NumberUtils from '../../utils/number';
import {GraphTitle} from './GraphTitle';

type StackedBarGraphProps = {
  title?: string;
  labels: string[]; // How many bars
  legend: string[]; // How many colors
  data: number[][];
  barColors: string[];
  dataUpdating?: boolean;
};

type TooltipData = {value: number; color: string; textColor: string};

export const StackedBarGraph = ({
  title,
  labels,
  legend,
  data,
  barColors,
  dataUpdating,
}: StackedBarGraphProps) => {
  const theme = useTheme();
  const {dims: graphDims, commonChartConfig} = useCommonGraphProps();
  const [selected, setSelected] = useState(-1);

  const stackData: stackDataItem[] = labels.map((value, i) => {
    const stacks = data[i].map((numValue, j): stackDataItem['stacks'][0] => ({
      value: numValue,
      color: barColors[j],
    }));
    const totalStackValue = stacks.reduce((prev, next) => prev + next.value, 0);

    const tooltipData = [
      {
        value: totalStackValue,
        color: 'black',
        textColor: theme.colors.background,
      },
    ]
      .concat(
        stacks.map(stackVal => ({
          ...stackVal,
          textColor: theme.colors.secondary,
        })) as TooltipData[],
      )
      .filter(val => val.value !== 0);

    return {
      label: value,

      topLabelComponent:
        totalStackValue > 0
          ? () => (
              <StackedBarTopLabel
                barIndex={i}
                labels={labels}
                selected={selected}
                tooltipData={tooltipData}
                totalStackValue={totalStackValue}
              />
            )
          : undefined,
      onPress: () => setSelected(prev => (prev === i ? -1 : i)),

      stacks,
    };
  });

  const {stepVal} = useGraphStepValue(
    data
      .map(value => value.reduce((prev, next) => prev + next, 0))
      .reduce((prev, next) => (prev > next ? prev : next), 0),
  );

  return (
    <Surface
      style={[
        STYLES.center,
        {
          ...STYLES.border,

          borderRadius: theme.roundness,
          backgroundColor: commonChartConfig.backgroundColor,
          padding: 5,
          paddingVertical: 10,
          width: graphDims.width,
          minHeight: graphDims.height,
        },
      ]}
      elevation={2}>
      {title && (
        <GraphTitle
          title={title}
          legend={legend
            .map((text, i) => ({
              text,
              color: barColors[i],
            }))
            .reverse()
            .concat([{text: 'Total', color: 'black'}])}
        />
      )}
      <BarChart
        parentWidth={graphDims.width}
        spacing={30}
        width={(graphDims.width / 4) * 2.85}
        noOfSections={4}
        isAnimated
        yAxisLabelPrefix="$"
        yAxisLabelContainerStyle={{marginRight: 5}}
        formatYLabel={label => NumberUtils.formatToK(label)}
        stackData={stackData}
        stepValue={stepVal}
        activeOpacity={CONSTANTS.activeOpacity}
      />
    </Surface>
  );
};

type StackedBarTopLabelProps = {
  totalStackValue: number;
  selected: number;
  barIndex: number;
  tooltipData: TooltipData[];
  labels: string[];
};

const StackedBarTopLabel = ({
  totalStackValue,
  selected,
  labels,
  barIndex,
  tooltipData,
}: StackedBarTopLabelProps) => {
  const islastBar = labels.length - 1 === barIndex;
  return (
    <View style={[STYLES.relative, STYLES.column, STYLES.width, STYLES.center]}>
      <Text
        variant="labelMedium"
        style={{
          backgroundColor: 'purple',
          opacity: 0,
          fontWeight: 'bold',
          textAlign: 'center',
        }}>
        10
      </Text>

      {selected !== barIndex && (
        <View
          style={[
            STYLES.absolute,
            STYLES.center,
            {
              bottom: 0,
              left: islastBar ? '-100%' : 0,
              width: '200%',
              alignItems: islastBar ? 'flex-end' : 'flex-start',
            },
          ]}>
          <Text
            variant="labelMedium"
            style={{
              opacity: selected === barIndex ? 0 : 1,
              fontWeight: 'bold',
              textAlign: 'center',
            }}>
            ${NumberUtils.formatToK(totalStackValue)}
          </Text>
        </View>
      )}

      {selected === barIndex && (
        <View
          style={[
            STYLES.absolute,
            {
              bottom: 0,
              left: islastBar ? '-100%' : 0,
              width: '200%',
              alignItems: islastBar ? 'flex-end' : 'flex-start',
            },
          ]}>
          {tooltipData.map((tooltipDataValue, tooltipIndex, arr) => {
            const tooltipColor = tooltipDataValue.color;

            const isLastValue = tooltipIndex === tooltipData.length - 1;

            return (
              <View key={`${tooltipColor}-${tooltipDataValue.value}`}>
                <BarGraphTooltip
                  color={tooltipColor}
                  textColor={tooltipDataValue.textColor}
                  text={`$${NumberUtils.formatToK(
                    tooltipDataValue.value.toFixed(0),
                  )}`}
                />
                {!isLastValue && <Spacing vertical={5} />}
              </View>
            );
          })}
        </View>
      )}
    </View>
  );
};
