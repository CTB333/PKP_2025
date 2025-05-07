import React from 'react';
import {Image, TouchableOpacity, View} from 'react-native';
import CONSTANTS from '../../constants/Constants';
import {Text, useTheme} from 'react-native-paper';
import STYLES from '../../styles';
import Skeleton from '../Skeleton';
import Spacing from '../Spacing';
import TimeCountdown from '../TimeCountdown';

const ImageHeight = CONSTANTS.imageHeight;

export type LargImageTitleDescCardStyling = {
  isActive?: boolean;
  outline?: boolean;
};

type LargeImageTitleDescCardProps = LargImageTitleDescCardStyling & {
  title: string;
  desc: string;
  image?: string;
  timer?: {
    text: string;
    time: number;
  };

  onPress?: () => void;
  loading?: boolean;
};

const LargeImageTitleDescCard = ({
  title,
  desc,
  image,
  loading,
  isActive,
  outline,
  timer,
  onPress,
}: LargeImageTitleDescCardProps) => {
  const theme = useTheme();
  const titleHeight = theme.fonts.titleLarge.fontSize + 7;

  return (
    <TouchableOpacity activeOpacity={onPress ? 0.8 : 1} onPress={onPress}>
      <View
        style={[
          outline && isActive
            ? {
                ...STYLES.border,
                borderWidth: STYLES.border.borderWidth * 5,
                borderColor: theme.colors.primary,
              }
            : undefined,
          {
            height: ImageHeight,
            width: '100%',
            backgroundColor: theme.colors.secondary,
            borderRadius: theme.roundness * 2,
            overflow: 'hidden',
          },
        ]}>
        {image ? (
          <Image
            style={[STYLES.width, STYLES.height, {resizeMode: 'cover'}]}
            source={{uri: image}}
          />
        ) : (
          <Skeleton loading={loading} />
        )}
      </View>

      <Spacing vertical={5} />

      <View
        style={[
          STYLES.width,
          loading
            ? {
                height: titleHeight,
              }
            : undefined,
        ]}>
        <Skeleton loading={loading}>
          <Text
            variant="titleLarge"
            style={[
              STYLES.bold,
              isActive ? {color: theme.colors.primary} : undefined,
            ]}>
            {title}
          </Text>
        </Skeleton>
      </View>

      <Spacing vertical={loading ? 5 : 2.5} />

      <View
        style={[
          STYLES.width,
          loading
            ? {
                height: titleHeight,
              }
            : undefined,
        ]}>
        <Skeleton loading={loading}>
          <Text numberOfLines={2} variant="titleSmall">
            {desc}
          </Text>
        </Skeleton>
      </View>

      <Spacing vertical={loading ? 0 : 2.5} />

      {timer && !loading && (
        <View
          style={[STYLES.width, STYLES.row, {justifyContent: 'space-between'}]}>
          <Text variant="titleSmall">{timer.text}</Text>
          <View style={[{maxWidth: '50%'}]}>
            <TimeCountdown
              endDate={timer.time}
              zeroDayOptions={{
                singleOnly: true,
              }}
            />
          </View>
        </View>
      )}

      <Spacing vertical={20} />
    </TouchableOpacity>
  );
};

export default LargeImageTitleDescCard;
