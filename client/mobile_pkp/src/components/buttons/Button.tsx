import React, {ReactNode, useCallback} from 'react';
import {ViewStyle} from 'react-native';
import {Button as PaperButton, useTheme} from 'react-native-paper';
import STYLES from '../../styles';

export enum ButtonType {
  Primary = 'Primary',
  Secondary = 'Secondary',
  Error = 'Error',
  Disabled = 'Disabled',
}

type ButtonProps = {
  type?: ButtonType;
  text?: string;
  icon?: string;
  loading?: boolean;
  disabled?: boolean;
  disabledStyle?: boolean;
  children?: ReactNode;
  onPress?: () => void;
};

const Button = ({
  text,
  type = ButtonType.Primary,
  loading,
  icon,
  children,
  disabled,
  disabledStyle,
  onPress,
}: ButtonProps) => {
  const theme = useTheme();

  const backgroundColor: ViewStyle = useCallback(
    (type: ButtonType): ViewStyle => {
      let color = theme.colors.background;
      switch (type) {
        case ButtonType.Primary:
          color = theme.colors.primary;
          break;
        case ButtonType.Error:
          color = theme.colors.error;
          break;
        case ButtonType.Disabled:
          color = theme.colors.surfaceDisabled;
          break;
        case ButtonType.Secondary:
          break;
        default:
          break;
      }

      if (disabled && disabledStyle) color = theme.colors.surfaceDisabled;

      return {
        backgroundColor: color,
      };
    },
    [disabled, disabledStyle],
  )(type);

  const textColor: string = useCallback(
    (type: ButtonType) => {
      let color = theme.colors.secondary;
      if (
        type === ButtonType.Primary ||
        type === ButtonType.Disabled ||
        type === ButtonType.Error
      )
        color = theme.colors.background;

      if (disabled && disabledStyle) color = theme.colors.background;

      return color;
    },
    [disabled, disabledStyle],
  )(type);

  const border: ViewStyle = useCallback(
    (type: ButtonType) => {
      if (
        type === ButtonType.Primary ||
        type === ButtonType.Disabled ||
        type === ButtonType.Error
      )
        return {};

      if (disabled && disabledStyle) return {};

      return {
        ...STYLES.border,
      };
    },
    [disabled, disabledStyle],
  )(type);

  return (
    <PaperButton
      loading={loading}
      textColor={textColor}
      style={[backgroundColor, border, STYLES.width]}
      icon={icon}
      onPress={disabled ? undefined : onPress}
      mode={'contained'}>
      {text ?? children}
    </PaperButton>
  );
};

export default Button;
