import {View, Text} from 'react-native';
import React from 'react';
import PageScroll from '../../components/PageScroll';
import useHeader from '../../hooks/components/useHeader';
import {ServicesScreenProps} from '../../navigation/TypesScreens';
import {ShowingServices, useGetServices} from '../../hooks/api/useGetServices';
import ServiceCard from '../../components/cards/ServiceCard';
import {LoadingCards} from '../../components/cards/LoadingCards';
import Spacing from '../../components/Spacing';
import {NotificationType} from '../../interfaces/notifications';
import {PageNames} from '../../navigation/PageNames';
import {useUserStore} from '../../stores/useUserStore';

const ServicesPage = ({navigation}: ServicesScreenProps) => {
  const user = useUserStore(state => state.user);
  const {
    services,
    notificationCount,
    loading,
    error,
    showing,
    setShowing,
    clearError,
    getServices,
  } = useGetServices({
    all: true,
    fireOnNavigate: true,
  });

  useHeader({
    pageName: PageNames.Services,
    leftIcons: [
      {
        icon: 'sort-variant',
        menuOptions: [
          {
            title: ShowingServices.All,
            active: showing === ShowingServices.All,
            onPress: () => setShowing(ShowingServices.All),
          },
          {
            title: ShowingServices.My,
            active: showing === ShowingServices.My,
            onPress: () => setShowing(ShowingServices.My),
          },
        ],
      },
    ],
    rightIcons: [
      {
        icon: 'bell',
        badge: notificationCount > 0 ? notificationCount : undefined,
        onPress: () =>
          navigation.navigate('Notifications', {
            type: NotificationType.Service,
          }),
      },

      {
        icon: 'plus-circle',
        onPress: () => navigation.navigate('CreateService'),
      },
    ],
    title: `${showing === ShowingServices.My ? 'My ' : ''}Offers`,
    deps: [showing, notificationCount, navigation.isFocused()],
  });

  const toService = (serviceId: string) =>
    navigation.navigate('ServiceDetails', {serviceId});

  return (
    <PageScroll onRefresh={getServices}>
      {loading ? (
        <LoadingCards />
      ) : (
        services.map(service => (
          <ServiceCard
            key={service.serviceId}
            {...service}
            onPress={() => toService(service.serviceId)}
          />
        ))
      )}
      <Spacing vertical={150} />
    </PageScroll>
  );
};

export default ServicesPage;
