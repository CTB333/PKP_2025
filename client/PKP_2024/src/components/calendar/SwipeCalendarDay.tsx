import {format, addDays} from 'date-fns';
import React, {useCallback} from 'react';
import {TouchableOpacity, View} from 'react-native';
import {useTheme} from 'react-native-paper';
import {
  DayComponentType,
  useCalendarContext,
} from 'react-native-swipe-calendar';
import CONSTANTS from '../../constants/Constants';
import STYLES from '../../styles';
import {useSwipeCalendarContext} from './SwipeCalendarProvider';
import SwipeCalendarDayText from './SwipeCalendarDayText';

const DATEFORMAT = 'yyyy-MM-dd';

const SwipeCalendarDay: DayComponentType = ({
  date,
  isInDisplayedMonth,
  isToday,
  isSelected,
}) => {
  const theme = useTheme();
  const ctx = useCalendarContext();
  const {markedDates, onHighlightPress} = useSwipeCalendarContext();
  const formatedMarkedDates = markedDates.map(marked =>
    format(marked.date, DATEFORMAT),
  );

  const dayAfter = format(addDays(date, 1), DATEFORMAT);
  const dayBefore = format(addDays(date, -1), DATEFORMAT);

  const fromatedDate = format(date, DATEFORMAT);

  const isMarked =
    formatedMarkedDates.findIndex(marked => marked === fromatedDate) !== -1;
  const isStart =
    isMarked &&
    formatedMarkedDates.findIndex(marked => marked === dayBefore) === -1;
  const isEnd =
    isMarked &&
    formatedMarkedDates.findIndex(marked => marked === dayAfter) === -1;

  const markedColor = markedDates.find(
    markedDate => format(markedDate.date, DATEFORMAT) === fromatedDate,
  )?.color;

  return (
    <TouchableOpacity
      onPress={isMarked ? () => onHighlightPress(date) : undefined}
      activeOpacity={isMarked ? CONSTANTS.activeOpacity : 1}
      disabled={!isMarked}
      style={{
        position: 'relative',

        alignItems: 'center',
        justifyContent: 'center',
        padding: 10,
        flex: 1,

        opacity: isInDisplayedMonth ? 1 : 0.5,
      }}>
      {isToday && (
        <View
          style={[
            STYLES.absoluteFill,
            STYLES.center,
            {justifyContent: 'flex-end'},
          ]}>
          <View
            style={[
              {
                backgroundColor:
                  isMarked && isInDisplayedMonth
                    ? theme.colors.background
                    : theme.colors.primary,
              },
              {width: 5, height: 5, borderRadius: 10},
            ]}
          />
        </View>
      )}
      <View style={[isMarked ? STYLES.hiddenOpacity : undefined]}>
        <SwipeCalendarDayText
          date={date}
          isInDisplayedMonth={isInDisplayedMonth}
          isMarked={isMarked}
        />
      </View>

      {isMarked && (
        <View style={[STYLES.absoluteFill, {paddingVertical: 5}]}>
          <View
            style={[
              STYLES.flex1,
              STYLES.center,
              {
                backgroundColor: markedColor,
              },
              {
                borderTopStartRadius: isStart ? 50 : 0,
                borderBottomStartRadius: isStart ? 50 : 0,

                borderTopEndRadius: isEnd ? 50 : 0,
                borderBottomEndRadius: isEnd ? 50 : 0,
              },
            ]}>
            <SwipeCalendarDayText
              date={date}
              isInDisplayedMonth={isInDisplayedMonth}
              isMarked={isMarked}
            />
          </View>
        </View>
      )}
    </TouchableOpacity>
  );
};

export default SwipeCalendarDay;
