import React from 'react';
import ModalTemplate, {ExtendModalTemplateProps} from './ModalTemplate';
import {Portal, useTheme} from 'react-native-paper';
import {ModalHeader} from './ModalHeader';
import {Text, View, ViewStyle} from 'react-native';
import {Text as RPText} from 'react-native-paper';
import STYLES from '../../styles';
import SwipeCalendarDay from '../calendar/SwipeCalendarDay';
import COLORS from '../../constants/Colors';
import {hexOpacity} from '../../utils/colors';
import Spacing from '../Spacing';

type CalendarInfoModalProps = ExtendModalTemplateProps & {};

type CalendarInfoCircleDateProps = {
  date: Date;
  bgColor: string;
  color: string;
};

type CalendarInfoRowProps = {
  circleProps: CalendarInfoCircleDateProps;
  regularText: string;
};

const CircleRadius = 40;

const CalendarInfoCircleDate = ({
  date,
  bgColor,
  color,
}: CalendarInfoCircleDateProps) => {
  const circleStyle: ViewStyle = {
    borderRadius: 100,
    width: CircleRadius,
    height: CircleRadius,
  };

  return (
    <View style={[STYLES.center, {backgroundColor: bgColor}, circleStyle]}>
      <Text style={[{fontWeight: 'bold', color}]}>{date.getDate()}</Text>
    </View>
  );
};

const CalendarInfoRow = ({circleProps, regularText}: CalendarInfoRowProps) => {
  return (
    <View style={[STYLES.row, STYLES.center, STYLES.space]}>
      <View style={[STYLES.center, STYLES.row, {justifyContent: 'flex-start'}]}>
        <CalendarInfoCircleDate {...circleProps} />
        <Spacing horizontal={15} />
      </View>
      <View style={[STYLES.row, STYLES.center, {flex: 1}]}>
        <RPText style={[{textAlign: 'center'}]} variant="titleMedium">
          {regularText}
        </RPText>
      </View>
    </View>
  );
};

const CalendarInfoModal = ({isVisible, onDismiss}: CalendarInfoModalProps) => {
  const theme = useTheme();
  const today = new Date();

  return (
    <Portal>
      <ModalTemplate
        onCancel={onDismiss}
        isVisible={isVisible}
        onDismiss={onDismiss}>
        <ModalHeader title="Calendar Key" />

        <CalendarInfoRow
          circleProps={{
            date: today,
            bgColor: hexOpacity(COLORS.primary, 0.75),
            color: theme.colors.background,
          }}
          regularText="Your service has been accepted into an event on this day"
        />
        <Spacing vertical={15} />
        <CalendarInfoRow
          circleProps={{
            date: today,
            bgColor: hexOpacity(COLORS.tertiary, 0.75),
            color: theme.colors.background,
          }}
          regularText="There's a confilict between applied events on this day"
        />
        <Spacing vertical={15} />
        <CalendarInfoRow
          circleProps={{
            date: today,
            bgColor: hexOpacity(COLORS.secondary, 0.75),
            color: theme.colors.background,
          }}
          regularText="Your service has applied to an event on this day"
        />
        <Spacing vertical={15} />
        <CalendarInfoRow
          circleProps={{
            date: today,
            bgColor: hexOpacity(COLORS.secondary, 0.45),
            color: theme.colors.background,
          }}
          regularText="This day has passed"
        />
      </ModalTemplate>
    </Portal>
  );
};

export default CalendarInfoModal;
