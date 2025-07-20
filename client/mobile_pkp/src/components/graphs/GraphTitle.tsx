import React from 'react';
import {View} from 'react-native';
import {Text} from 'react-native-paper';
import STYLES from '../../styles';
import Spacing from '../Spacing';

export type GraphLegendProps = {
  text: string;
  color: string;
};

type GraphTitleProps = {
  title: string;
  legend: GraphLegendProps[];
};

export const GraphTitle = ({title, legend}: GraphTitleProps) => {
  return (
    <View style={[STYLES.width, STYLES.center, STYLES.column]}>
      <Text
        style={[STYLES.width, STYLES.textCenter, STYLES.bold]}
        variant="titleLarge">
        {title}
      </Text>

      {legend.length > 0 && (
        <>
          <Spacing vertical={5} />
          {legend.map((firstValue, i, arr) => {
            if (i % 2 === 1) return null;

            const secondVal = i !== legend.length - 1 ? arr[i + 1] : null;

            return (
              <View
                key={firstValue.text}
                style={[
                  STYLES.row,
                  STYLES.center,
                  secondVal ? STYLES.space : undefined,
                  {width: '50%'},
                ]}>
                <GraphLegend {...firstValue} />
                {secondVal && <GraphLegend {...secondVal} />}
              </View>
            );
          })}
          <Spacing vertical={5} />
        </>
      )}
    </View>
  );
};

const GraphLegend = ({text, color}: GraphLegendProps) => {
  const size = 7.5;
  return (
    <View style={[STYLES.row, STYLES.center]}>
      <View
        style={[
          {
            width: size,
            height: size,
            borderRadius: size,
            backgroundColor: color,
          },
        ]}
      />
      <Spacing horizontal={5} />
      <Text style={[STYLES.bold, {color}]} variant="labelMedium">
        {text}
      </Text>
    </View>
  );
};
