import {View, Image} from 'react-native';
import React from 'react';
import {EventDetailsScreenProps} from '../../navigation/TypesScreens';
import useHeader from '../../hooks/components/useHeader';
import PageScroll from '../../components/PageScroll';
import STYLES from '../../styles';
import CONSTANTS from '../../constants/Constants';
import {Chip, FAB, Text, useTheme} from 'react-native-paper';
import Spacing from '../../components/Spacing';
import FormHeader from '../../components/FormHeader';
import EventDate from '../../components/cards/EventDate';
import {addressToString, cutString} from '../../utils/toString';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import useEventDetails from '../../hooks/pages/useEventDetails';
import EventLoading from '../../components/EventLoading';
import TimeCountdown from '../../components/TimeCountdown';
import {ReviewType} from '../../interfaces/review';
import ReviewList from '../../components/ReviewList';
import OrganizedBy from '../../components/OrganizedBy';
import {PageNames} from '../../navigation/PageNames';
import {UserProfileTabs} from '../UserFlow/UserProfile';

const EventDetailsPage = ({route, navigation}: EventDetailsScreenProps) => {
  const theme = useTheme();
  const eventId = route.params.eventId;
  const {bottom} = useSafeAreaInsets();

  const {
    event,
    categories,
    dates,
    loading,
    isOrganizer,
    organizer,
    earliestDate,

    applicationsClosed,
    eventIsOver,

    reviews,
    reviewsLoading,

    hasApplied,
  } = useEventDetails({
    eventId,
  });

  useHeader({
    pageName: PageNames.EventDetails,
    leftIcons: [
      {
        icon: 'arrow-left',
        onPress: () => navigation.goBack(),
      },
    ],
    rightIcons: [],
    title: 'Event Details',
    subTitle: cutString(event?.title ?? '...', 40),
    deps: [event?.title],
  });

  if (loading || !event || !organizer)
    return <EventLoading loading={loading} imageSkeleton />;

  const toEventManager = () => {
    navigation.navigate(`EventManager`, {eventId});
  };

  const toCreateEventApplication = () => {
    navigation.navigate(`CreateEventApplication`, {
      eventId,
      prevApplicant: hasApplied(),
    });
  };

  const toEventApplicationManager = () => {
    navigation.navigate(`EventApplicationManager`, {eventId});
  };

  const toOrganizerProfile = () => {
    navigation.navigate(`UserProfile`, {
      userId: organizer.userId,
      activeTab: UserProfileTabs.Events,
    });
  };

  const toCreateReview = () => {
    navigation.navigate(`CreateReview`, {
      type: ReviewType.Event,
      subjectId: event.organizerId,
      eventId,
    });
  };

  const toReview = (reviewId: string) => {
    navigation.navigate(`Review`, {reviewId, title: 'Event Review'});
  };

  const EventFAB = ({
    icon,
    label,
    onPress,
  }: {
    icon?: string;
    onPress?: () => void;
    label: string;
  }) => (
    <FAB
      color={theme.colors.background}
      style={{
        backgroundColor: theme.colors.primary,
      }}
      mode="elevated"
      onPress={onPress}
      icon={icon}
      label={label}
    />
  );

  const ReviewFAB = () => (
    <EventFAB
      onPress={toCreateReview}
      icon={'comment-plus'}
      label={'Leave a review'}
    />
  );

  const ApplicationFAB = () => (
    <EventFAB
      onPress={
        hasApplied() ? toEventApplicationManager : toCreateEventApplication
      }
      icon={hasApplied() ? 'file-document' : 'send'}
      label={hasApplied() ? 'Manage Applications' : 'Apply as vendor'}
    />
  );

  const OrganizerFAB = () => (
    <EventFAB
      onPress={toEventManager}
      icon={'briefcase'}
      label="Manage Event"
    />
  );

  return (
    <PageScroll
      outside={
        <View style={[STYLES.absolute, {right: 20, bottom: bottom}]}>
          {isOrganizer ? (
            <OrganizerFAB />
          ) : eventIsOver ? (
            hasApplied() && <ReviewFAB />
          ) : (
            <ApplicationFAB />
          )}
        </View>
      }>
      <>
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
            source={{uri: event.imageCrop ?? event.image}}
          />
        </View>

        <Spacing vertical={10} />

        {/* Application Closing Date Countdown */}
        <>
          <View style={[STYLES.center]}>
            <Text
              style={
                applicationsClosed
                  ? [STYLES.bold, STYLES.textCenter, {width: '75%'}]
                  : undefined
              }
              variant="titleMedium">
              {applicationsClosed
                ? 'Applications are currently closed to new vendors'
                : 'Applications close in the next:'}
            </Text>
            {!applicationsClosed && (
              <TimeCountdown
                endDate={event.vendorAppOpenUntil}
                zeroDayOptions={{singleOnly: true}}
                bold
                variant="headlineMedium"
              />
            )}
          </View>
        </>

        {eventIsOver && (
          <View style={[STYLES.center]}>
            <Text
              style={eventIsOver ? [STYLES.bold] : undefined}
              variant={eventIsOver ? 'headlineMedium' : 'titleMedium'}>
              {eventIsOver ? 'Event is Over' : 'Event starts in:'}
            </Text>
            {earliestDate && (
              <TimeCountdown
                endDate={earliestDate.start}
                zeroDayOptions={{singleOnly: true}}
                bold
                variant="headlineMedium"
              />
            )}
          </View>
        )}
        <Spacing vertical={10} />

        <View>
          <Text variant="titleMedium">{event.desc}</Text>
        </View>
        <Spacing vertical={15} />

        <FormHeader leftAlign title={'Event Location'} spaceUnder={10} />
        <Text variant="titleMedium">{addressToString(event.address)}</Text>
        <Spacing vertical={15} />

        <FormHeader
          leftAlign
          title={dates.length > 1 ? 'Event Dates' : 'Event Date'}
          spaceUnder={15}
        />
        {dates.map((date, index) => (
          <EventDate key={date.dateId} label={`Day ${index + 1}`} date={date} />
        ))}
        <Spacing vertical={15} />

        <FormHeader
          leftAlign
          title={'Looking for Vendors With...'}
          spaceUnder={10}
        />
        <Text variant="titleMedium">{event.vendorDesc}</Text>
        <View
          style={[
            STYLES.row,
            event.vendorCategories.length > 1 ? STYLES.center : undefined,
            {flexWrap: 'wrap', marginTop: 5},
          ]}>
          {categories.map(v => {
            return (
              <Chip mode="outlined" style={[{margin: 5}]} key={v}>
                {v}
              </Chip>
            );
          })}
        </View>

        <Spacing vertical={15} />
        <OrganizedBy user={organizer} onPress={toOrganizerProfile} />
        {eventIsOver && <Spacing vertical={15} />}

        {eventIsOver && (
          <ReviewList
            loading={reviewsLoading}
            reviews={reviews}
            onPress={toReview}
          />
        )}
        <Spacing vertical={150} />
      </>
    </PageScroll>
  );
};

export default EventDetailsPage;
