import React from 'react';
import PageScroll from '../../components/PageScroll';
import useHeader from '../../hooks/components/useHeader';
import {ServiceManagerScreenProps} from '../../navigation/TypesScreens';
import toString from '../../utils/toString';
import useServiceManager from '../../hooks/pages/useServiceManager';
import Spacing from '../../components/Spacing';
import OutlinedCard from '../../components/cards/OutlinedCard';
import {useTheme} from 'react-native-paper';
import Calendar from '../../components/calendar/Calendar';
import CalendarInfoModal from '../../components/modals/CalendarInfoModal';
import PageLoading from '../../components/PageLoading';
import {toEndOfDay} from '../../utils/dates';
import {PageNames} from '../../navigation/PageNames';

const ServiceManager = ({navigation, route}: ServiceManagerScreenProps) => {
  const toServices = () => navigation.navigate(`App`, {screen: 'Services'});

  const theme = useTheme();
  const serviceId = route.params.serviceId;
  const {
    service,
    removeLoad,
    eventDates,
    pageLoading,
    eventDatesLoading,

    showInfo,

    closeInfo,
    deleteService,
    refreshPage,
    onInfoPress,
  } = useServiceManager({
    serviceId,
    onRemove: () => toServices(),
  });

  useHeader({
    pageName: PageNames.ServiceManager,
    leftIcons: [{icon: 'arrow-left', onPress: () => navigation.goBack()}],
    rightIcons: [
      {
        icon: 'pencil',
        onPress: () => navigation.navigate(`CreateService`, {serviceId}),
      },
    ],
    title: `Manage Service`,
    subTitle: service?.title,
    deps: [toString(service)],
  });

  const toEventApplications = (startDate?: number) => {
    if (startDate)
      return navigation.navigate(`ViewEventApplications`, {
        serviceId,
        startDate,
        endDate: toEndOfDay(new Date(startDate)).getTime(),
      });

    navigation.navigate(`ViewEventApplications`, {serviceId});
  };

  if (pageLoading || eventDatesLoading) return <PageLoading />;

  return (
    <PageScroll onRefresh={refreshPage}>
      <Calendar
        highlightDates={eventDates}
        onHighlightPress={date => toEventApplications(date.getTime())}
        onInfoPress={onInfoPress}
      />
      <Spacing vertical={15} />

      <OutlinedCard
        title="View Applications"
        endTextBold
        endIcon={'chevron-right'}
        endText={service ? `${service.events.length}` : undefined}
        onPress={() => toEventApplications()}
      />
      <Spacing vertical={15} />

      <OutlinedCard
        activeBorderColor={theme.colors.background}
        activeBgColor={theme.colors.error}
        borderColor={removeLoad ? theme.colors.background : theme.colors.error}
        bgcolor={removeLoad ? theme.colors.error : theme.colors.background}
        title="Delete Service"
        endIcon={'trash-can'}
        onPress={deleteService}
        loading={removeLoad}
        loadingColor={theme.colors.background}
      />

      <CalendarInfoModal isVisible={showInfo} onDismiss={closeInfo} />
    </PageScroll>
  );
};

export default ServiceManager;
