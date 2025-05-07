import React from 'react';
import {View} from 'react-native';
import STYLES from '../../styles';
import IconButton from '../buttons/IconButton';
import SquareIconButton from '../buttons/SquareIconButton';
import {useTheme} from 'react-native-paper';

export type GraphButtonsProps = {
  isBarChart?: boolean;
  onLeft?: () => void;
  onLineChart?: () => void;
  onBarChart?: () => void;
  onSettings?: () => void;
  onRight?: () => void;
};

const GraphButtons = ({
  isBarChart,
  onLeft,
  onLineChart,
  onBarChart,
  onSettings,
  onRight,
}: GraphButtonsProps) => {
  const theme = useTheme();
  return (
    <View style={[STYLES.row, STYLES.center, STYLES.space]}>
      <IconButton
        hidden={onLeft === undefined}
        onPress={onLeft}
        style={STYLES.border}
        icon={'chevron-left'}
      />

      <View style={[STYLES.row, STYLES.center]}>
        <SquareIconButton
          outlineColor={!isBarChart ? theme.colors.primary : undefined}
          outlineWidth={!isBarChart ? 2 : undefined}
          color={!isBarChart ? theme.colors.primary : undefined}
          onPress={onLineChart}
          hidden={onLineChart === undefined}
          icon={'chart-line-variant'}
        />

        <SquareIconButton
          hidden={onSettings === undefined}
          onPress={onSettings}
          icon="settings"
        />

        <SquareIconButton
          outlineColor={isBarChart ? theme.colors.primary : undefined}
          outlineWidth={isBarChart ? 2 : undefined}
          color={isBarChart ? theme.colors.primary : undefined}
          onPress={onBarChart}
          hidden={onBarChart === undefined}
          icon={'chart-bar'}
        />
      </View>

      <IconButton
        hidden={onRight === undefined}
        onPress={onRight}
        style={STYLES.border}
        icon={'chevron-right'}
      />
    </View>
  );
};

export default GraphButtons;
