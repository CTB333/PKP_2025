import React from 'react';
import {Text} from 'react-native';
import {useTheme} from 'react-native-paper';

const SwipeCalendarDayText = ({
  isMarked,
  isInDisplayedMonth,
  date,
}: {
  date: Date;
  isMarked: boolean;
  isInDisplayedMonth: boolean;
}) => {
  const theme = useTheme();
  return (
    <Text
      style={[
        {
          color:
            isMarked && !isInDisplayedMonth
              ? theme.colors.primary
              : isMarked
              ? theme.colors.background
              : 'black',
          fontWeight: 'bold',
        },
      ]}>
      {date.getDate()}
    </Text>
  );
};

export default SwipeCalendarDayText;
