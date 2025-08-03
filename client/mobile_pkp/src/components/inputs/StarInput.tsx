import React from 'react';
import {Pressable, View} from 'react-native';
import {Icon, useTheme} from 'react-native-paper';
import CONSTANTS from '../../constants/Constants';
import STYLES from '../../styles';
import useIsOpen from '../../hooks/utils/useIsOpen';

type StarInputProps = {
  readOnly?: boolean;
  isHalf?: boolean;
  size?: number;
  onHalfPress?: () => void;
  onPress?: () => void;
};

const StarInput = ({
  readOnly,
  isHalf,
  size = CONSTANTS.icons.size.normal * 2,
  onHalfPress,
  onPress,
}: StarInputProps) => {
  const theme = useTheme();
  const isOutline = isHalf === undefined;

  const {isOpen, open, close} = useIsOpen();

  return (
    <View style={[STYLES.relative, {opacity: isOpen ? 0.8 : 1}]}>
      <Icon
        color={isOutline ? theme.colors.secondary : theme.colors.primary}
        size={size}
        source={isOutline ? 'star-outline' : isHalf ? 'star-half' : 'star'}
      />
      <View style={[STYLES.absoluteFill, {zIndex: -1}]}>
        <Icon
          color={theme.colors.secondary}
          size={size}
          source={'star-outline'}
        />
      </View>
      <Pressable
        disabled={readOnly}
        style={[
          {
            position: 'absolute',
            top: 0,
            left: 0,
            height: '100%',
            width: '50%',
          },
        ]}
        onPressIn={open}
        onPressOut={close}
        onPress={onHalfPress ?? onPress}
      />
      <Pressable
        disabled={readOnly}
        style={[
          {
            position: 'absolute',
            top: 0,
            right: 0,
            height: '100%',
            width: '50%',
          },
        ]}
        onPressIn={open}
        onPressOut={close}
        onPress={onPress}
      />
    </View>
  );
};

export default StarInput;
