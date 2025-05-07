import React from 'react';
import PageScroll from '../../components/PageScroll';
import useHeader from '../../hooks/components/useHeader';
import useViewServiceApplicants, {
  ApplicantViewing,
} from '../../hooks/pages/useViewServiceApplicants';
import {ViewServiceApplicantsScreenProps} from '../../navigation/TypesScreens';
import Page from '../../components/Page';
import {View} from 'react-native';
import EventLoading from '../../components/EventLoading';
import ServiceCard from '../../components/cards/ServiceCard';
import Spacing from '../../components/Spacing';
import SortingMenu from '../../components/SortingMenu';
import CONSTANTS from '../../constants/Constants';
import {Text} from 'react-native-paper';
import STYLES from '../../styles';
import {PageNames} from '../../navigation/PageNames';

const ViewServiceApplicants = ({
  route,
  navigation,
}: ViewServiceApplicantsScreenProps) => {
  const eventId = route.params.eventId;
  const enlistedOnly = route.params.enlistedOnly;

  const {event, services, loading, viewing, refresh, setViewing} =
    useViewServiceApplicants({
      eventId,
      enlistedOnly,
    });
  useHeader({
    pageName: PageNames.ViewServiceApplicants,
    leftIcons: [{icon: 'arrow-left', onPress: () => navigation.goBack()}],
    rightIcons: [
      !enlistedOnly
        ? {
            icon: 'sort-variant',
            rotation: 180,
            menuOptions: [
              {
                title: ApplicantViewing.All,
                active: viewing === ApplicantViewing.All,
                onPress: () => setViewing(ApplicantViewing.All),
              },
              {
                title: ApplicantViewing.FullyPaid,
                active: viewing === ApplicantViewing.FullyPaid,
                onPress: () => setViewing(ApplicantViewing.FullyPaid),
              },
              {
                title: ApplicantViewing.Accepted,
                active: viewing === ApplicantViewing.Accepted,
                onPress: () => setViewing(ApplicantViewing.Accepted),
              },
              {
                title: ApplicantViewing.Waiting,
                active: viewing === ApplicantViewing.Waiting,
                onPress: () => setViewing(ApplicantViewing.Waiting),
              },
              {
                title: ApplicantViewing.Rejected,
                active: viewing === ApplicantViewing.Rejected,
                onPress: () => setViewing(ApplicantViewing.Rejected),
              },
            ],
          }
        : undefined,
    ],
    title: `Event ${enlistedOnly ? 'Services' : 'Applicants'}`,
    deps: [viewing, enlistedOnly],
  });

  if (loading || !event) return <EventLoading loading={loading} />;

  const toServiceDetails = (serviceId: string) =>
    navigation.navigate('ServiceDetails', {
      serviceId,
      eventId,
      isAcceptable: enlistedOnly ? false : true,
    });

  return (
    <PageScroll onRefresh={refresh}>
      {services.length > 0 ? (
        services.map(service => {
          return (
            <ServiceCard
              key={service.serviceId}
              {...service}
              onPress={() => toServiceDetails(service.serviceId)}
            />
          );
        })
      ) : (
        <View style={[STYLES.center]}>
          <Text>
            This event does not have any
            {viewing === ApplicantViewing.All
              ? ''
              : ` ${viewing.toLowerCase()}`}{' '}
            applications
          </Text>
        </View>
      )}

      <Spacing vertical={200} />
    </PageScroll>
  );
};

export default ViewServiceApplicants;
