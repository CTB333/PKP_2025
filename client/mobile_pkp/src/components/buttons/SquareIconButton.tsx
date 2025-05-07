import React from 'react';
import IconButton, {IconButtonProps} from './IconButton';
import {useTheme} from 'react-native-paper';
import STYLES from '../../styles';

type SquareIconButtonProps = Omit<IconButtonProps, 'style'> & {
  outlineColor?: string;
  activeOutlineColor?: string;
  outlineWidth?: number;
};

const SquareIconButton = (props: SquareIconButtonProps) => {
  const theme = useTheme();
  const {outlineColor, activeOutlineColor, outlineWidth} = props;
  return (
    <IconButton
      {...props}
      style={pressed => [
        {...STYLES.border, borderRadius: theme.roundness},
        outlineColor
          ? {
              borderColor: outlineColor,
            }
          : undefined,
        activeOutlineColor && pressed
          ? {
              borderColor: activeOutlineColor,
            }
          : undefined,
        outlineWidth
          ? {
              borderWidth: outlineWidth,
            }
          : undefined,
      ]}
    />
  );
};

export default SquareIconButton;
