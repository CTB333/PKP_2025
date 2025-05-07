import React from 'react';
import {EnlistableStatus} from '../../../interfaces/enlistable';
import {View} from 'react-native';
import PageScrollFAB from '../PageScrollFAB';
import {useTheme} from 'react-native-paper';

type AcceptedStatusButtonsProps = {
  onPress?: (status: EnlistableStatus) => void;
  loading?: boolean;
  disabled?: boolean;
};

const AcceptedStatusButtons = ({
  loading,
  disabled,
  onPress = () => {},
}: AcceptedStatusButtonsProps) => {
  const theme = useTheme();
  return (
    <View>
      <PageScrollFAB
        icon="undo-variant"
        onLeft
        bgColor={theme.colors.error}
        label="Un-Accept"
        disabled={disabled}
        loading={loading}
        onPress={() => onPress(EnlistableStatus.Waiting)}
      />
    </View>
  );
};

export default AcceptedStatusButtons;
