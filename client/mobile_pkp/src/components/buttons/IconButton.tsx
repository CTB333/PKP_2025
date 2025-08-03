import React from 'react';
import {Pressable, StyleProp, View, ViewStyle} from 'react-native';
import {IconSource} from 'react-native-paper/lib/typescript/components/Icon';
import VIcon from '@react-native-vector-icons/ionicons';
import CONSTANTS from '../../constants/Constants';
import {useTheme, IconButton as PaperIconButton} from 'react-native-paper';
import STYLES from '../../styles';
import {IoniconNames} from './IconTypes';

export type IconButtonProps = {
  icon: IconSource;

  size?: number;
  hidden?: boolean;
  activeColor?: string;
  color?: string;
  activeBgcolor?: string;
  bgcolor?: string;
  style?: StyleProp<ViewStyle> | ((pressed: boolean) => StyleProp<ViewStyle>);

  onPress?: () => void;
};

const VectorIconComponents = ['settings'];
const PADDING = 8;

const IconButton = ({
  icon,

  size,
  hidden,
  activeColor,
  color,
  activeBgcolor,
  bgcolor,
  style: parentStyle,

  onPress,
}: IconButtonProps) => {
  const theme = useTheme();
  const {isV3} = theme;

  const usingSize = size ?? CONSTANTS.icons.size.normal * 1.15;

  const buttonSize = isV3 ? usingSize + 2 * PADDING : usingSize * 1.5;

  const containerColor = (pressed: boolean) =>
    pressed
      ? activeBgcolor ?? theme.colors.surfaceDisabled
      : bgcolor ?? theme.colors.background;
  const iconColor = (pressed: boolean) =>
    pressed
      ? activeColor ?? theme.colors.background
      : color ?? theme.colors.secondary;
  const style = (pressed: boolean) =>
    typeof parentStyle === 'function' ? parentStyle(pressed) : parentStyle;

  return (
    <Pressable
      pointerEvents="box-only"
      style={({pressed}) => [hidden ? {opacity: 0} : undefined]}
      onPress={hidden ? undefined : onPress}>
      {({pressed}) =>
        VectorIconComponents.includes(icon as string) ? (
          <View
            style={[
              {
                flexGrow: 1,
                width: buttonSize,
                height: buttonSize,
                backgroundColor: containerColor(pressed),
                margin: 6,
              },
              STYLES.center,
              style(pressed),
            ]}>
            <VIcon
              name={icon as IoniconNames}
              color={iconColor(pressed)}
              size={usingSize}
            />
          </View>
        ) : (
          <PaperIconButton
            style={style(pressed)}
            containerColor={containerColor(pressed)}
            iconColor={iconColor(pressed)}
            icon={icon}
            size={usingSize}
          />
        )
      }
    </Pressable>
  );
};

export default IconButton;
