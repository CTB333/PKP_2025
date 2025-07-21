import React, {useCallback} from 'react';
import Page from '../../components/Page';
import PageScroll from '../../components/PageScroll';
import useHeader from '../../hooks/components/useHeader';
import {ViewAllFundsScreenProps} from '../../navigation/TypesScreens';
import useViewAllFundsPage from '../../hooks/pages/useViewAllFundsPage';
import Spacing from '../../components/Spacing';
import SmallImageCard from '../../components/cards/SmallImageCard';
import {IEvent} from '../../interfaces/event';
import PageLoading from '../../components/PageLoading';
import {View} from 'react-native';
import {PageNames} from '../../navigation/PageNames';

const ViewAllFundsPage = ({navigation}: ViewAllFundsScreenProps) => {
  useHeader({
    pageName: PageNames.ViewAllFunds,
    title: 'Payments by Event',
    leftIcons: [
      {
        icon: 'arrow-left',
        onPress: () => navigation.goBack(),
      },
    ],
    rightIcons: [],
  });

  const {events, eventsLoading, paymentsLoading, getEventPaymentTotal} =
    useViewAllFundsPage();

  const toEventFunds = useCallback(
    (event: IEvent) => () => {
      navigation.navigate(`ViewEventFunds`, {eventId: event.eventId});
    },
    [],
  );

  if (eventsLoading || paymentsLoading) return <PageLoading />;

  return (
    <PageScroll>
      {events.map(event => (
        <View key={event.eventId}>
          <SmallImageCard
            image={event.imageCrop ?? event.image}
            title={event.title}
            centerTitle
            subtitle={`$${getEventPaymentTotal(event).toFixed(2)}`}
            subtitleBold
            endIcon="chevron-right"
            onPress={toEventFunds(event)}
          />
          <Spacing vertical={15} />
        </View>
      ))}
      <Spacing vertical={150} />
    </PageScroll>
  );
};

export default ViewAllFundsPage;
