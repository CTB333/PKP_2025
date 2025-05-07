import React from 'react';
import {View} from 'react-native';
import PageScrollFAB from '../PageScrollFAB';
import {EnlistableStatus} from '../../../interfaces/enlistable';
import {useTheme} from 'react-native-paper';

type WaitingStatusButtonsProps = {
  onPress?: (status: EnlistableStatus) => void;
  loading?: boolean;
  disableLeft?: boolean;
  disableRight?: boolean;
  disabled?: boolean;
};

const WaitingStatusButtons = ({
  onPress = () => {},
  loading,
  disableLeft,
  disableRight,
  disabled,
}: WaitingStatusButtonsProps) => {
  const theme = useTheme();
  return (
    <View>
      <PageScrollFAB
        bgColor={theme.colors.error}
        onLeft
        icon="thumb-down"
        label="Deny"
        disabled={disabled || disableLeft}
        loading={loading}
        onPress={() => onPress(EnlistableStatus.Rejected)}
      />
      <PageScrollFAB
        label="Accept"
        icon="thumb-up"
        disabled={disabled || disableRight}
        loading={loading}
        onPress={() => onPress(EnlistableStatus.Accepted)}
      />
    </View>
  );
};

export default WaitingStatusButtons;
