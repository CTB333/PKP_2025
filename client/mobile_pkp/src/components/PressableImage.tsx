import {Pressable, View} from 'react-native';
import React, {ReactNode} from 'react';
import {Surface, useTheme} from 'react-native-paper';
import STYLES from '../styles';
import CONSTANTS from '../constants/Constants';

type PressableImageProps = {
  elevated?: boolean;
  onPress?: () => void;
  children?: ReactNode;
};

const PressableImage = ({elevated, onPress, children}: PressableImageProps) => {
  const theme = useTheme();
  return (
    <View
      style={[
        {
          borderRadius: theme.roundness * 2,
          overflow: 'hidden',
        },
      ]}>
      <Surface
        style={[
          STYLES.width,
          {
            height: CONSTANTS.imageHeight,
            backgroundColor: theme.colors.secondary,
          },
        ]}
        elevation={elevated ? 5 : 0}>
        <Pressable
          onPress={onPress}
          style={({pressed}) => [
            STYLES.width,
            STYLES.height,
            STYLES.center,
            {
              backgroundColor: pressed
                ? theme.colors.secondary + '90'
                : theme.colors.secondary,
              overflow: 'hidden',
              borderRadius: theme.roundness * 2,
            },
          ]}>
          {children}
        </Pressable>
      </Surface>
    </View>
  );
};

export default PressableImage;
