import React from 'react';
import {View} from 'react-native';
import PageScrollFAB from '../PageScrollFAB';
import {EnlistableStatus} from '../../../interfaces/enlistable';

type RejectedStatusButtonsProps = {
  onPress?: (status: EnlistableStatus) => void;
  loading?: boolean;
  disabled?: boolean;
};

const RejectedStatusButtons = ({
  onPress = () => {},
  loading,
  disabled,
}: RejectedStatusButtonsProps) => {
  return (
    <View>
      <PageScrollFAB
        icon="undo-variant"
        label="Un-Reject"
        disabled={disabled}
        loading={loading}
        onPress={() => onPress(EnlistableStatus.Waiting)}
      />
    </View>
  );
};

export default RejectedStatusButtons;
