import {View, Pressable} from 'react-native';
import React from 'react';
import {IEventDate} from '../../interfaces/dates';
import STYLES from '../../styles';
import {Text, useTheme} from 'react-native-paper';
import {dateToLocalTimeString, dateToTimeString} from '../../utils/toString';
import Spacing from '../Spacing';

type EventDateProps = {
  date: IEventDate;
  label?: string;
  onPress?: () => void;
  isActive?: boolean;
  spacing?: number;
};

const EventDate = ({
  date,
  label,
  onPress,
  isActive,
  spacing = 10,
}: EventDateProps) => {
  const theme = useTheme();

  const start = new Date(date.start);
  const end = new Date(date.end);

  const isSameDay = start.toLocaleDateString() === end.toLocaleDateString();

  return (
    <View>
      <Pressable
        onPress={onPress}
        style={({pressed}) => [
          STYLES.width,
          STYLES.border,
          isActive || (pressed && onPress)
            ? {borderColor: theme.colors.primary}
            : undefined,
          isActive ? {borderWidth: 2} : undefined,
          {padding: 15, borderRadius: theme.roundness},
        ]}>
        {({pressed}) =>
          label && (
            <View>
              <Text
                variant="titleMedium"
                style={[
                  STYLES.bold,
                  (pressed && onPress) || isActive
                    ? {color: theme.colors.primary}
                    : undefined,
                ]}>
                {label}
              </Text>
              <Text
                style={[
                  (pressed && onPress) || isActive
                    ? {color: theme.colors.primary}
                    : undefined,
                  isActive ? STYLES.bold : undefined,
                ]}
                variant="titleSmall">
                {dateToLocalTimeString(start)} -{' '}
                {isSameDay ? dateToTimeString(end) : dateToLocalTimeString(end)}
              </Text>
            </View>
          )
        }
      </Pressable>
      <Spacing vertical={spacing} />
    </View>
  );
};

export default EventDate;
