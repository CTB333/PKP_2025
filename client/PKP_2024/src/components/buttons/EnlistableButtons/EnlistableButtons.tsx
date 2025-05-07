import React from 'react';
import {View} from 'react-native';
import {EnlistableStatus, IEnlistable} from '../../../interfaces/enlistable';
import WaitingStatusButtons from './WaitingStatusButtons';
import RejectedStatusButtons from './RejectedStatusButtons';
import AcceptedStatusButtons from './AcceptedStatusButtons';

type EnlistableButtonsProps = {
  enlistable?: IEnlistable;
  onPress?: (status: EnlistableStatus) => void;
  loading?: boolean;
};

const EnlistableButtons = ({
  enlistable,
  loading,
  onPress,
}: EnlistableButtonsProps) => {
  const status = enlistable?.status;

  switch (status) {
    case EnlistableStatus.Rejected:
      return (
        <RejectedStatusButtons
          loading={loading}
          disabled={loading}
          onPress={onPress}
        />
      );
    case EnlistableStatus.Waiting:
      return (
        <WaitingStatusButtons
          loading={loading}
          disabled={loading}
          onPress={onPress}
        />
      );
    case EnlistableStatus.Accepted:
      return (
        <AcceptedStatusButtons
          loading={loading}
          disabled={loading}
          onPress={onPress}
        />
      );
    default:
      return <View></View>;
  }
};

export default EnlistableButtons;
