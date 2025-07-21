import {differenceInCalendarMonths, format} from 'date-fns';
import React, {useCallback, useRef, useState} from 'react';
import {LayoutAnimation} from 'react-native';
import Calendar, {CalendarImperativeApi} from 'react-native-swipe-calendar';
import {useSharedValue} from 'react-native-reanimated';
import SwipeCalendarProvider, {
  SwipeCalendarDate,
} from './SwipeCalendarProvider';
import SwipeCalendarDay from './SwipeCalendarDay';
import SwipeCalendarHeader from './SwipeCalendarHeader';
import {useTheme} from 'react-native-paper';

type SwipeCalendarProps = {
  markedDates: SwipeCalendarDate[];
  onHighlightPress?: (date: Date) => void;
  onInfoPress?: () => void;
};

const SwipeCalendar = ({
  markedDates,
  onHighlightPress = () => {},
  onInfoPress = () => {},
}: SwipeCalendarProps) => {
  const theme = useTheme();

  const calendarRef = useRef<CalendarImperativeApi>(null);
  const monthAnimCallbackNode = useSharedValue(0);

  const [today] = useState(new Date());
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);

  const onPageChange = useCallback((date: Date) => {
    setCurrentDate(date);
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
  }, []);

  const onDateSelect = (date: Date, options: {isSelected: boolean}) => {
    setSelectedDate(options.isSelected ? null : date);

    // Automatically change page if selected date is in prev/next month
    const diff = differenceInCalendarMonths(date, currentDate);
    if (diff >= 1) calendarRef.current?.incrementPage({animated: true});
    if (diff <= -1) calendarRef.current?.decrementPage({animated: true});
    if (diff !== 0) setCurrentDate(date);
  };

  return (
    <SwipeCalendarProvider
      markedDates={markedDates}
      onHighlightPress={onHighlightPress}
      onInfoPress={onInfoPress}>
      <Calendar
        pageInterval="month"
        theme={{
          todayIndicatorDotColor: 'black',

          // todayIsAMarkedDate
          // ? 'black'
          // : theme.colors.primary,
          inactiveOpacity: 0.5,
        }}
        ref={calendarRef}
        currentDate={currentDate}
        onDateSelect={onDateSelect}
        onPageChange={onPageChange}
        HeaderComponent={SwipeCalendarHeader}
        DayComponent={SwipeCalendarDay}
        selectedDate={selectedDate}
        monthAnimCallbackNode={monthAnimCallbackNode}
      />
    </SwipeCalendarProvider>
  );
};

export default SwipeCalendar;
