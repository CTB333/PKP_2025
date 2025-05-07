import React from 'react';
import PageScroll from '../../components/PageScroll';
import {ViewEventFundsScreenProps} from '../../navigation/TypesScreens';
import useHeader from '../../hooks/components/useHeader';
import useViewEventFundsPage from '../../hooks/pages/useViewEventFundsPage';
import PageLoading from '../../components/PageLoading';
import {cutString} from '../../utils/toString';
import ViewEventFundsUserCard from '../../components/cards/ViewEventFundsUserCard';
import {View} from 'react-native';
import Spacing from '../../components/Spacing';
import {PageNames} from '../../navigation/PageNames';
import STYLES from '../../styles';
import {Text} from 'react-native-paper';

const ViewEventFundsPage = ({navigation, route}: ViewEventFundsScreenProps) => {
  const {
    event,
    serviceOrganizers,
    services,
    payments,
    showHoldMsg,
    eventLoading,
    paymentsLoading,
    usersLoading,
    onUserLongPress,
    closeBottomSheet,
  } = useViewEventFundsPage({
    eventId: route.params.eventId,
    navigation,
  });

  useHeader({
    pageName: PageNames.ViewEventFunds,
    title: 'Event Payments',
    subTitle: cutString(event?.title ?? '', 20),
    leftIcons: [
      {
        icon: 'arrow-left',
        onPress: () => {
          closeBottomSheet();
          navigation.goBack();
        },
      },
    ],
    rightIcons: [],
    deps: [event?.title],
  });

  if (eventLoading || paymentsLoading || usersLoading || !event)
    return <PageLoading />;

  const onServicePress = (serviceId: string) =>
    navigation.navigate(`ServiceDetails`, {serviceId});

  return (
    <PageScroll
      topComponent={
        showHoldMsg && (
          <View style={[STYLES.center]}>
            <Text variant="titleMedium">
              ** Press and hold a user to see more options **
            </Text>
          </View>
        )
      }>
      {serviceOrganizers.map(user => (
        <View key={user.userId}>
          <ViewEventFundsUserCard
            user={user}
            services={services.filter(
              service => service.organizerId === user.userId,
            )}
            onServicePress={onServicePress}
            onLongPress={onUserLongPress(user.userId)}
            amount={payments
              .filter(payment => payment.buyerId === user.userId)
              .map(payment => payment.price)
              .reduce((sum, val) => (sum += val), 0)
              .toFixed(2)}
          />
          <Spacing vertical={15} />
        </View>
      ))}
    </PageScroll>
  );
};

export default ViewEventFundsPage;
