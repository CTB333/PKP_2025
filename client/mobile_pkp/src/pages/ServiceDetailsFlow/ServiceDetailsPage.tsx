import React from 'react';
import PageScroll from '../../components/PageScroll';
import {Image, View} from 'react-native';
import CONSTANTS from '../../constants/Constants';
import {Chip, Text, useTheme} from 'react-native-paper';
import useServiceDetails from '../../hooks/pages/useServiceDetails';
import STYLES from '../../styles';
import EventLoading from '../../components/EventLoading';
import {ServiceDetailsScreenProps} from '../../navigation/TypesScreens';
import useHeader from '../../hooks/components/useHeader';
import Spacing from '../../components/Spacing';
import PageScrollFAB from '../../components/buttons/PageScrollFAB';
import FormHeader from '../../components/FormHeader';
import EventDate from '../../components/cards/EventDate';
import toString, {cutString} from '../../utils/toString';
import {EnlistableStatus} from '../../interfaces/enlistable';
import ReviewList from '../../components/ReviewList';
import {ReviewType} from '../../interfaces/review';
import OrganizedBy from '../../components/OrganizedBy';
import EnlistableButtons from '../../components/buttons/EnlistableButtons/EnlistableButtons';
import {PageNames} from '../../navigation/PageNames';
import {UserProfileTabs} from '../UserFlow/UserProfile';

const ServiceDetailsPage = ({navigation, route}: ServiceDetailsScreenProps) => {
  const theme = useTheme();
  const params = route.params;
  const eventId = route.params.eventId;
  const {isAcceptable, serviceId} = params;

  const {
    service,
    organizer,
    loading,

    isEnlisted,
    isWaiting,
    isRejected,
    isEventOrganizer,
    isServiceOrganizer,

    reviews,
    reviewsLoading,
    canReview,

    isAcceptedAndFullyPaid,
    eventService,
    enlistedStatus,

    showAcceptService,
    showRejectService,
    showUnAcceptService,
    showUnRejectService,
    managerCannotChange,

    applicationDates,

    updateLoading,
    updateServiceApplication,
  } = useServiceDetails(params);

  useHeader({
    pageName: PageNames.ServiceDetails,
    leftIcons: [{icon: 'arrow-left', onPress: () => navigation.goBack()}],
    rightIcons: [],
    title: `Offer Details`,
    subTitle: cutString(service?.title ?? '...', 40),
    deps: [service?.title],
  });

  if (loading || !service || !organizer)
    return (
      <EventLoading
        imageSkeleton
        loading={loading}
        errorText="The service you are looking for could not be found"
      />
    );

  const toServiceManager = () =>
    navigation.navigate(`ServiceManager`, {serviceId: service.serviceId});

  const toCreateReview = () =>
    navigation.navigate(`CreateReview`, {
      type: ReviewType.Service,
      subjectId: service.organizerId,
      serviceId,
    });

  const toOrganizerProfile = () =>
    navigation.navigate('UserProfile', {
      userId: organizer.userId,
      activeTab: UserProfileTabs.Services,
    });

  return (
    <PageScroll
      outside={
        isServiceOrganizer ? (
          <PageScrollFAB
            icon="briefcase"
            label="Manage Offer"
            onPress={toServiceManager}
          />
        ) : canReview ? (
          <PageScrollFAB
            onPress={toCreateReview}
            icon={'comment-plus'}
            label={'Leave a review'}
          />
        ) : (
          !isAcceptedAndFullyPaid && (
            <EnlistableButtons
              enlistable={eventService}
              onPress={updateServiceApplication}
              loading={updateLoading}
            />
          )
        )
      }>
      <View
        style={[
          {
            height: CONSTANTS.imageHeight * 1.1,
            width: '100%',
            backgroundColor: loading
              ? theme.colors.secondary + '40'
              : theme.colors.secondary,
            borderRadius: theme.roundness * 2,
            overflow: 'hidden',
          },
        ]}>
        <Image
          style={[STYLES.width, STYLES.height, {backgroundColor: 'green'}]}
          source={{uri: service.uri}}
        />
      </View>

      <Spacing vertical={10} />
      {isAcceptable && (
        <Text variant="headlineSmall" style={[STYLES.bold, STYLES.textCenter]}>
          Application{' '}
          {isWaiting
            ? 'Recieved'
            : isEnlisted
            ? 'Accepted'
            : isRejected
            ? 'Rejected'
            : 'Something Went Wrong'}
        </Text>
      )}
      {isAcceptable && <Spacing vertical={10} />}

      <View style={[STYLES.row, STYLES.center, {flexWrap: 'wrap'}]}>
        {service.categories.map(v => {
          return (
            <Chip mode="outlined" style={[{margin: 5}]} key={v}>
              {v}
            </Chip>
          );
        })}
      </View>

      <Spacing vertical={5} />
      <View>
        <Text
          style={[service.desc.length < 100 ? STYLES.textCenter : undefined]}
          variant="titleMedium">
          {service.desc}
        </Text>
      </View>
      <Spacing vertical={10} />
      {applicationDates.length > 0 && (
        <FormHeader
          leftAlign
          title={
            applicationDates.length > 1
              ? !isAcceptable
                ? 'Applied for Dates'
                : 'Application for Dates'
              : !isAcceptable
              ? 'Applied Date'
              : 'Application Date'
          }
          spaceUnder={15}
        />
      )}
      {applicationDates.length > 0 &&
        applicationDates.map((date, index) => (
          <EventDate key={date.dateId} label={`Day ${index + 1}`} date={date} />
        ))}

      <OrganizedBy user={organizer} onPress={toOrganizerProfile} />
      <Spacing vertical={10} />
      <ReviewList reviews={reviews} loading={reviewsLoading} />

      <Spacing vertical={150} />
    </PageScroll>
  );
};

export default ServiceDetailsPage;
