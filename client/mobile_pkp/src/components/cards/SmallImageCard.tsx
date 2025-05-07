import React from 'react';
import {Image, Pressable, View} from 'react-native';
import STYLES from '../../styles';
import {Icon, Text, useTheme} from 'react-native-paper';
import Spacing from '../Spacing';
import CONSTANTS from '../../constants/Constants';
import IconButton from '../buttons/IconButton';

type SmallImageCardProps = {
  image: string;
  title: string;
  centerTitle?: boolean;
  subtitle: string;
  subtitleBold?: boolean;
  endIcon?: string;
  onPress?: () => void;
};

const IMAGE_DIMENSION = 75;

const SmallImageCard = ({
  image,
  title,
  centerTitle,
  subtitle,
  subtitleBold,
  endIcon,
  onPress,
}: SmallImageCardProps) => {
  const theme = useTheme();
  return (
    <Pressable
      onPress={onPress}
      style={({pressed}) => [
        STYLES.row,
        STYLES.border,
        {padding: 10, borderRadius: theme.roundness * 2},
        pressed && onPress ? {borderColor: theme.colors.primary} : undefined,
      ]}>
      {({pressed}) => (
        <>
          <Image
            source={{uri: image}}
            style={[
              {
                width: IMAGE_DIMENSION,
                height: IMAGE_DIMENSION,
                borderRadius: theme.roundness * 2,
              },
            ]}
          />
          <Spacing horizontal={10} />
          <View style={[STYLES.flex1, centerTitle ? STYLES.center : undefined]}>
            <Text
              variant="titleLarge"
              style={[
                STYLES.bold,
                pressed && onPress ? {color: theme.colors.primary} : undefined,
              ]}>
              {title}
            </Text>
            <Spacing vertical={5} />
            <View style={[STYLES.flex1, STYLES.center]}>
              <Text
                style={[
                  subtitleBold ? STYLES.bold : undefined,
                  pressed && onPress
                    ? {color: theme.colors.primary}
                    : undefined,
                ]}
                numberOfLines={2}
                variant={subtitleBold ? 'titleLarge' : 'bodyMedium'}>
                {subtitle}
              </Text>
            </View>
          </View>
          {endIcon && (
            <View style={[STYLES.center]}>
              <IconButton
                icon={endIcon}
                color={pressed && onPress ? theme.colors.primary : undefined}
              />
            </View>
          )}
        </>
      )}
    </Pressable>
  );
};

export default SmallImageCard;
