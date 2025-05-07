import React, {useCallback, useRef} from 'react';
import {View} from 'react-native';
import {useTheme} from 'react-native-paper';
import toString from '../../utils/toString';
import {DateData, MarkedDates} from 'react-native-calendars/src/types';
import {MarkingProps} from 'react-native-calendars/src/calendar/day/marking';
import {addDays} from 'date-fns';
import COLORS from '../../constants/Colors';
import SwipeCalendar from './SwipeCalendar';
import {SwipeCalendarDate} from './SwipeCalendarProvider';

type CalendarProps = {
  highlightDates: SwipeCalendarDate[];

  onHighlightPress?: (date: Date) => void;
  onInfoPress?: () => void;
};

const Calendar = ({
  highlightDates,
  onHighlightPress,
  onInfoPress,
}: CalendarProps) => {
  return (
    <SwipeCalendar
      markedDates={highlightDates}
      onHighlightPress={onHighlightPress}
      onInfoPress={onInfoPress}
    />
  );
};

export default Calendar;
