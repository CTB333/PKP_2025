import React from 'react';
import {Pressable, View} from 'react-native';
import {Avatar, Text, useTheme} from 'react-native-paper';
import CONSTANTS from '../constants/Constants';
import STYLES, {pressedOpacity} from '../styles';
import Spacing from './Spacing';
import {TouchableOpacity} from 'react-native-gesture-handler';
import IconButton from './buttons/IconButton';

type UserImageProps = {
  label?: string;
  type?: 'large' | 'small';
  title?: string;
  subTitle?: string;
  endIcon?: string;
  onPress?: () => void;
  onLongPress?: () => void;
};

const UserImage = ({
  label,
  type = 'large',
  title,
  subTitle,
  endIcon = 'chevron-right',
  onPress,
  onLongPress,
}: UserImageProps) => {
  const theme = useTheme();
  const isLarge = type === 'large';
  const activeOpacity = 0.8;
  return isLarge ? (
    <TouchableOpacity
      disabled={!onPress}
      onPress={onPress}
      onLongPress={onLongPress}
      delayLongPress={250}
      activeOpacity={activeOpacity}
      style={[STYLES.center]}>
      {label && (
        <Avatar.Text
          size={CONSTANTS.icons.size.normal * 8}
          label={label.toUpperCase()}
        />
      )}
      {label && title && <Spacing vertical={10} />}
      {title && (
        <Text
          style={[
            onPress ? {color: theme.colors.primary} : undefined,
            STYLES.bold,
          ]}
          variant="headlineMedium">
          {title}
        </Text>
      )}
      {title && subTitle && <Spacing vertical={5} />}
      {subTitle && <Text variant="titleLarge">{subTitle}</Text>}
    </TouchableOpacity>
  ) : (
    <Pressable
      onPress={onPress}
      onLongPress={onLongPress}
      delayLongPress={250}
      style={({pressed}) => [
        STYLES.row,
        STYLES.border,
        STYLES.center,
        pressedOpacity(pressed),
        {
          justifyContent: 'space-between',
          padding: 15,
          borderRadius: theme.roundness,
        },
      ]}>
      <View style={[STYLES.row, STYLES.center, {justifyContent: 'flex-start'}]}>
        {label && (
          <Avatar.Text
            size={CONSTANTS.icons.size.normal * 3}
            label={label.toUpperCase()}
          />
        )}
        <Spacing horizontal={10} />
        <View>
          {title && (
            <Text
              style={[
                onPress ? {color: theme.colors.primary} : undefined,
                STYLES.bold,
              ]}
              variant="titleLarge">
              {title}
            </Text>
          )}
          {subTitle && <Text variant="titleSmall">{subTitle}</Text>}
        </View>
      </View>
      <View>
        <IconButton icon={endIcon} onPress={onPress} />
      </View>
    </Pressable>
  );
};

export default UserImage;
