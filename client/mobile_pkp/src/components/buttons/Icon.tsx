import React from 'react';
import {IconSource} from 'react-native-paper/lib/typescript/components/Icon';
import useIcon from '../../hooks/components/useIcon';
import {Pressable} from 'react-native';
import {Icon as PaperIcon} from 'react-native-paper';
import VIcon from '@react-native-vector-icons/ionicons';
import STYLES from '../../styles';
import {IoniconNames} from './IconTypes';

export enum IconType {
  Primary = 'Primary',
  Secondary = 'Secondary',
  Error = 'Error',
}

export type IconProps = {
  icon: IconSource;
  type?: IconType;
  border?: boolean;
  opacity?: boolean;
  hidden?: boolean;
  disabled?: boolean;
  size?: number;
  onPress?: () => void;
};

const VectorIconComponents = ['settings'];

const Icon = (props: IconProps) => {
  const {icon, size, buttonSize, bgColor, iconColor, border, opacity, hidden} =
    useIcon(props);

  return (
    <Pressable
      onPress={props.onPress}
      disabled={props.hidden || props.disabled}
      style={({pressed}) => [
        {width: buttonSize, height: buttonSize, borderRadius: buttonSize * 2},
        STYLES.center,
        bgColor(),
        border(),
        hidden(),
        opacity(pressed),
      ]}>
      {({pressed}) =>
        VectorIconComponents.includes(icon as string) ? (
          <VIcon color={iconColor()} name={icon as IoniconNames} size={size} />
        ) : (
          <PaperIcon color={iconColor()} source={icon} size={size} />
        )
      }
    </Pressable>
  );
};

export default Icon;
