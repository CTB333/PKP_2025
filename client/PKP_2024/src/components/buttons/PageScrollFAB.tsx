import {View} from 'react-native';
import React from 'react';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {FAB, useTheme} from 'react-native-paper';
import STYLES from '../../styles';

type IconOrLabel =
  | {icon: string; label?: string}
  | {icon?: string; label: string};

type PageScrollFABProps = {
  icon: string;
  bgColor?: string;
  label?: string;
  onPress?: () => void;
  loading?: boolean;
  disabled?: boolean;
  onLeft?: boolean;
};

const PageScrollFAB = ({
  icon,
  bgColor,
  label,
  onPress,
  loading,
  disabled,
  onLeft = false,
}: PageScrollFABProps) => {
  const {bottom, right, left} = useSafeAreaInsets();
  const theme = useTheme();

  return (
    <View
      style={[
        STYLES.absolute,
        {
          right: onLeft ? undefined : right + 20,
          left: onLeft ? left + 20 : undefined,
          bottom: bottom,
        },
      ]}>
      <FAB
        mode="elevated"
        color={theme.colors.background}
        style={[
          {
            backgroundColor: disabled
              ? theme.colors.surfaceDisabled
              : bgColor ?? theme.colors.primary,
          },
        ]}
        icon={icon}
        label={label}
        loading={loading}
        onPress={disabled ? undefined : onPress}
      />
    </View>
  );
};

export default PageScrollFAB;
