import React, {useEffect} from 'react';
import PageScroll from '../../components/PageScroll';
import {ViewEventApplicationsScreenProps} from '../../navigation/TypesScreens';
import useViewEventApplications from '../../hooks/pages/useViewEventApplications';
import PageLoading from '../../components/PageLoading';
import EventCard from '../../components/cards/EventCard';
import SortingMenu from '../../components/SortingMenu';
import CONSTANTS from '../../constants/Constants';
import useHeader from '../../hooks/components/useHeader';
import {ApplicantViewing} from '../../hooks/pages/useViewServiceApplicants';
import DateRangeModal from '../../components/modals/DateRangeModal';
import Spacing from '../../components/Spacing';
import toString from '../../utils/toString';
import {PageNames} from '../../navigation/PageNames';

const ViewEventApplications = ({
  navigation,
  route,
}: ViewEventApplicationsScreenProps) => {
  const serviceId = route.params.serviceId;

  const {dateRangeHook, service, events, loading, viewing, setViewing} =
    useViewEventApplications({
      serviceId,
      dateRangeProps: {
        startDate: route.params?.startDate,
        endDate: route.params?.endDate,
      },
    });

  useHeader({
    pageName: PageNames.ViewEventApplications,
    leftIcons: [
      {icon: 'arrow-left', onPress: () => navigation.goBack()},
      {icon: 'calendar', onPress: () => dateRangeHook.openModal()},
    ],
    rightComponent: (
      <SortingMenu
        title="Filter"
        titleSize="titleSmall"
        iconSize={CONSTANTS.icons.size.normal * 1.5}
        selected={viewing}
        items={[
          {
            title: ApplicantViewing.All,
            onPress: () => setViewing(ApplicantViewing.All),
          },
          {
            title: ApplicantViewing.Waiting,
            onPress: () => setViewing(ApplicantViewing.Waiting),
          },
          {
            title: ApplicantViewing.Accepted,
            onPress: () => setViewing(ApplicantViewing.Accepted),
          },
          {
            title: ApplicantViewing.Rejected,
            onPress: () => setViewing(ApplicantViewing.Rejected),
          },
        ]}
      />
    ),
    title: `Applications`,
    deps: [viewing],
  });

  if (loading || !service) return <PageLoading />;

  const toEventServiceManager = (eventId: string) =>
    navigation.navigate('EventServiceManager', {serviceId, eventId});

  return (
    <PageScroll>
      {events.map(event => (
        <EventCard
          key={event.eventId}
          {...event}
          vendorTimer
          onPress={() => toEventServiceManager(event.eventId)}
        />
      ))}

      <Spacing vertical={150} />
      <DateRangeModal {...dateRangeHook} />
    </PageScroll>
  );
};

export default ViewEventApplications;
