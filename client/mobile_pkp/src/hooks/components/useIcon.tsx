import React, {useCallback} from 'react';
import {IconProps, IconType} from '../../components/buttons/Icon';
import CONSTANTS from '../../constants/Constants';
import {useTheme} from 'react-native-paper';
import toString from '../../utils/toString';
import {TextStyle, ViewStyle} from 'react-native';
import STYLES from '../../styles';

const PADDING = 8;

const useIcon = (props: IconProps) => {
  const {isV3, colors} = useTheme();
  const size = props.size ?? CONSTANTS.icons.size.normal * 1.15;
  const buttonSize = isV3 ? size + 2 * PADDING : size * 1.5;

  const {icon, type} = props;

  const bgColor = useCallback(
    (pressed?: boolean): ViewStyle => {
      let color = colors.primary;
      if (type === IconType.Secondary) color = colors.background;
      if (type === IconType.Error) color = colors.error;
      return {backgroundColor: color};
    },
    [toString(colors), type],
  );

  const iconColor = useCallback(
    (pressed?: boolean) => {
      let color = colors.background;
      if (type == IconType.Secondary) color = colors.secondary;
      return color;
    },
    [toString(colors), type],
  );

  const border = useCallback(
    (pressed?: boolean): ViewStyle => {
      if (!props.border) return {};
      return {
        ...STYLES.border,
      };
    },
    [toString(colors), props.border],
  );

  const opacity = useCallback(
    (pressed?: boolean): ViewStyle => {
      if (props.opacity == false || !pressed) return {};
      return {
        opacity: CONSTANTS.activeOpacity,
      };
    },
    [props.opacity],
  );

  const hidden = useCallback((): ViewStyle => {
    if (!props.hidden) return {};
    return {
      opacity: 0,
    };
  }, [props.hidden]);

  return {
    icon,
    size,
    buttonSize,

    bgColor,
    iconColor,
    border,
    opacity,
    hidden,
  };
};

export default useIcon;
