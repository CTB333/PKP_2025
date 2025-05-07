import React from 'react';
import PageScroll from '../../components/PageScroll';
import {EventApplicationManagerScreenProps} from '../../navigation/TypesScreens';
import useHeader from '../../hooks/components/useHeader';
import useEventApplicationManager from '../../hooks/pages/useEventApplicationManager';
import LoadingScreen, {
  LoadingScreenType,
} from '../../components/loading/LoadingScreen';
import ServiceCard from '../../components/cards/ServiceCard';
import {View} from 'react-native';
import STYLES from '../../styles';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {FAB, useTheme} from 'react-native-paper';
import {PageNames} from '../../navigation/PageNames';

const EventApplicationManagerPage = ({
  route,
  navigation,
}: EventApplicationManagerScreenProps) => {
  const theme = useTheme();
  const {bottom} = useSafeAreaInsets();

  const {eventId} = route.params;
  const {event, services, loading} = useEventApplicationManager({eventId});

  useHeader({
    pageName: PageNames.EventApplicationManager,
    leftIcons: [
      {
        icon: 'arrow-left',
        onPress: () => navigation.goBack(),
      },
    ],
    rightIcons: [],
    title: `Event Applications`,
    subTitle: event?.title,
    deps: [event?.title],
  });

  if (loading || !event)
    return <LoadingScreen type={LoadingScreenType.Cards} />;

  const toEventServiceManager = (serviceId: string) => () => {
    navigation.navigate(`EventServiceManager`, {eventId, serviceId});
  };

  const toCreateApplication = () => {
    navigation.navigate(`CreateEventApplication`, {
      eventId,
      prevApplicant: true,
    });
  };

  return (
    <PageScroll
      outside={
        <View style={[STYLES.absolute, {right: 20, bottom: bottom}]}>
          <FAB
            color={theme.colors.background}
            style={{
              backgroundColor: theme.colors.primary,
            }}
            mode="elevated"
            onPress={toCreateApplication}
            icon={'pencil'}
            label={`Update Applications`}
          />
        </View>
      }>
      {services.map(service => (
        <ServiceCard
          key={service.serviceId}
          onPress={toEventServiceManager(service.serviceId)}
          {...service}
        />
      ))}
    </PageScroll>
  );
};

export default EventApplicationManagerPage;
