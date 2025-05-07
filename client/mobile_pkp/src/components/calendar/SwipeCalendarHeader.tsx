import {format} from 'date-fns';
import React from 'react';
import {View, Text} from 'react-native';
import {
  HeaderComponentType,
  useCalendarContext,
} from 'react-native-swipe-calendar';
import STYLES from '../../styles';
import IconButton from '../buttons/IconButton';
import {useSwipeCalendarContext} from './SwipeCalendarProvider';

const SwipeCalendarHeader: HeaderComponentType = ({startDate}) => {
  const {theme} = useCalendarContext();
  const {onInfoPress} = useSwipeCalendarContext();
  const headerText = format(startDate, theme.headerDateFormat);

  return (
    <View style={[STYLES.relative, {alignItems: 'center'}]}>
      <Text
        style={{
          fontSize: theme.headerFontSize,
          fontFamily: theme.headerFontFamily,
          color: theme.headerFontColor,
          textTransform: theme.headerTextTransform,
        }}>
        {headerText}
      </Text>

      <View
        style={[STYLES.absoluteFill, STYLES.center, {alignItems: 'flex-end'}]}>
        <IconButton onPress={onInfoPress} icon={'information-outline'} />
      </View>
    </View>
  );
};

export default SwipeCalendarHeader;
