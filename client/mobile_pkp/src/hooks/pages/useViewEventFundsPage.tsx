import React, {useCallback, useState} from 'react';
import useGetEvent from '../api/useGetEvent';
import useGetPayments from '../api/useGetPayments';
import useGetUsers from '../api/useGetUsers';
import {useGetServices} from '../api/useGetServices';
import useTimeoutEffect from '../utils/useTimeoutEffect';
import {useBottomSheet} from '../../context/BottomSheetProvider';
import {View} from 'react-native';
import Spacing from '../../components/Spacing';
import Button, {ButtonType} from '../../components/buttons/Button';
import {ViewEventFundsScreenProps} from '../../navigation/TypesScreens';
import {ReviewType} from '../../interfaces/review';

type UseViewEventFundsPageProps = {
  eventId: string;
  navigation: ViewEventFundsScreenProps['navigation'];
};

const useViewEventFundsPage = ({
  eventId,
  navigation,
}: UseViewEventFundsPageProps) => {
  const {event, loading: eventLoading} = useGetEvent({
    eventId,
    fireOnNavigate: true,
  });
  const paymentIds = (event?.vendors ?? [])
    .flatMap(vendor => [vendor.depositId, vendor.paymentId])
    .filter(paymentId => paymentId) as string[];
  const serviceOrganizerIds = [
    ...new Set((event?.vendors ?? []).map(vendor => vendor.applicantId)),
  ];
  const serviceIds = (event?.vendors ?? []).map(vendor => vendor.serviceId);
  const {payments, loading: paymentsLoading} = useGetPayments({
    paymentIds,
    fireOnNavigate: true,
  });
  const {users: serviceOrganizers, loading: usersLoading} = useGetUsers({
    userIds: serviceOrganizerIds,
    fireOnNavigate: true,
  });
  const {services, loading: servicesLoading} = useGetServices({
    serviceIds,
    fireOnNavigate: true,
  });

  const {
    setComponent,
    setSnapPoints,
    open: openBottomSheet,
    close: closeBottomSheet,
  } = useBottomSheet();

  const [showHoldMsg, setShowHoldMsg] = useState(true);
  const [selectedUser, setSelectedUser] = useState('');

  useTimeoutEffect(
    () => {
      setShowHoldMsg(false);
    },
    [],
    3500,
  );

  const BottomSheetComponent = (
    <View style={[{paddingHorizontal: 15, paddingTop: 5}]}>
      <Button
        type={ButtonType.Primary}
        text="View User"
        icon="account-circle"
        onPress={() => {
          closeBottomSheet();
          navigation.navigate(`UserProfile`, {userId: selectedUser});
        }}
      />
      <Spacing vertical={15} />

      <Button
        type={ButtonType.Secondary}
        text="Review User"
        icon="square-edit-outline"
        onPress={() => {
          closeBottomSheet();
          navigation.navigate(`CreateReview`, {
            type: ReviewType.User,
            subjectId: selectedUser,
          });
        }}
      />
      <Spacing vertical={15} />

      <Button
        type={ButtonType.Secondary}
        text="Close"
        icon="cancel"
        onPress={closeBottomSheet}
      />
    </View>
  );

  const onUserLongPress = useCallback(
    (userId: string) => () => {
      console.log(`Long Press`);
      setSelectedUser(userId);
      setComponent(BottomSheetComponent);
      setSnapPoints(['25%']);
      openBottomSheet();
    },
    [],
  );

  return {
    eventLoading,
    usersLoading,
    paymentsLoading,
    servicesLoading,
    showHoldMsg,
    event,
    serviceOrganizers,
    services,
    payments,

    onUserLongPress,
    closeBottomSheet,
  };
};

export default useViewEventFundsPage;
