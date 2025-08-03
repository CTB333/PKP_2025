import React from 'react';
import {Pressable, View} from 'react-native';
import {Surface, Text, useTheme, ActivityIndicator} from 'react-native-paper';
import {IconSource} from 'react-native-paper/lib/typescript/components/Icon';
import {ElevationLevels} from 'react-native-paper/lib/typescript/types';
import STYLES from '../../styles';
import CONSTANTS from '../../constants/Constants';
import Spacing from '../Spacing';
import IconButton from '../buttons/IconButton';
import {cutString} from '../../utils/toString';

type OutlinedCardProps = {
  title?: string;
  subTitle?: string;
  endText?: string;
  endIcon?: IconSource;

  titleBold?: boolean;
  titleLineNumber?: number;
  endTextBold?: boolean;

  elevation?: ElevationLevels;
  bgcolor?: string;
  borderColor?: string;
  activeBgColor?: string;
  activeBorderColor?: string;
  loading?: boolean;
  loadingColor?: string;
  opacity?: number;

  onPress?: () => void;
  onIconPress?: () => void;
};

const OutlinedCard = ({
  title,
  subTitle,
  endText,

  titleBold,
  titleLineNumber,
  endTextBold,

  endIcon,
  elevation = 2,
  bgcolor,
  borderColor,
  activeBgColor,
  activeBorderColor,
  opacity,
  loading,
  loadingColor,

  onPress,
  onIconPress,
}: OutlinedCardProps) => {
  const theme = useTheme();
  return (
    <Pressable style={[{opacity}]} onPress={onPress}>
      {({pressed}) => (
        <Surface
          elevation={elevation}
          style={[
            STYLES.border,
            STYLES.row,

            {
              padding: 10,
              borderRadius: theme.roundness * 2,
              backgroundColor: pressed
                ? activeBgColor ?? theme.colors.background
                : bgcolor ?? theme.colors.background,
              justifyContent: 'space-between',
              borderColor: pressed
                ? activeBorderColor ?? theme.colors.primary
                : borderColor ?? theme.colors.secondary,
            },
          ]}>
          <View
            style={[
              STYLES.center,
              {
                alignItems: 'flex-start',
                maxWidth: '80%',
              },
            ]}>
            {title && (
              <Text
                style={[
                  titleBold ? STYLES.bold : undefined,
                  {
                    color: pressed
                      ? activeBorderColor ?? theme.colors.primary
                      : borderColor ?? theme.colors.secondary,
                  },
                ]}
                numberOfLines={titleLineNumber}
                variant="titleMedium">
                {title}
              </Text>
            )}
            {subTitle && (
              <Text
                style={[
                  {
                    color: pressed
                      ? activeBorderColor ?? theme.colors.primary
                      : borderColor ?? theme.colors.secondary,
                  },
                ]}
                variant="titleSmall">
                {subTitle}
              </Text>
            )}
          </View>

          <View style={[STYLES.row, STYLES.center, {maxWidth: '20%'}]}>
            {endText && (
              <Text
                variant="titleMedium"
                style={[
                  endTextBold ? STYLES.bold : undefined,
                  {
                    color: pressed
                      ? activeBorderColor ?? theme.colors.primary
                      : borderColor ?? theme.colors.secondary,
                  },
                ]}>
                {endText}
              </Text>
            )}
            {endText && <Spacing horizontal={10} />}
            {(endIcon !== undefined || loading) && (
              <View style={[STYLES.center]}>
                {loading ? (
                  endIcon ? (
                    <View style={[STYLES.relative]}>
                      <View style={[STYLES.hiddenOpacity]}>
                        <IconButton icon={endIcon} />
                      </View>
                      <View style={[STYLES.absoluteFill, STYLES.center]}>
                        <ActivityIndicator
                          color={loadingColor ?? theme.colors.primary}
                          size={CONSTANTS.icons.size.normal * 1.15}
                        />
                      </View>
                    </View>
                  ) : (
                    <ActivityIndicator
                      color={loadingColor ?? theme.colors.primary}
                      size={CONSTANTS.icons.size.normal * 1.15}
                    />
                  )
                ) : (
                  endIcon && (
                    <IconButton
                      activeBgcolor={activeBgColor}
                      bgcolor={pressed ? activeBgColor : bgcolor}
                      activeColor={activeBorderColor}
                      color={
                        pressed
                          ? activeBorderColor ?? theme.colors.primary
                          : borderColor
                      }
                      icon={endIcon}
                    />
                  )
                )}
              </View>
            )}
          </View>
        </Surface>
      )}
    </Pressable>
  );
};

export default OutlinedCard;
