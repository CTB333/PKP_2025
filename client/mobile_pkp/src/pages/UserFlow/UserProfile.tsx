import React from 'react';
import PageScroll from '../../components/PageScroll';
import {View} from 'react-native';
import {Text} from 'react-native-paper';
import STYLES from '../../styles';
import {UserProfileScreenProps} from '../../navigation/TypesScreens';
import UserImage from '../../components/UserImage';
import useHeader from '../../hooks/components/useHeader';
import useUserProfile from '../../hooks/pages/useUserProfile';
import PageLoading from '../../components/PageLoading';
import {userInitials} from '../../utils/toString';
import Spacing from '../../components/Spacing';
import {LoadingCards} from '../../components/cards/LoadingCards';
import EventCard from '../../components/cards/EventCard';
import SortingMenu from '../../components/SortingMenu';
import FormHeader from '../../components/FormHeader';
import ServiceCard from '../../components/cards/ServiceCard';
import ReviewCard from '../../components/cards/ReviewCard';
import {PageNames} from '../../navigation/PageNames';

export enum UserProfileTabs {
  Events = 'Events',
  Services = 'Services',
  Reviews = 'Reviews',
}

const UserProfile = ({navigation, route}: UserProfileScreenProps) => {
  const userId = route.params.userId;
  const activeTab = route.params.activeTab ?? UserProfileTabs.Events;
  const {
    scrollRef,

    profileUser,
    loading,

    events,
    eventsLoading,

    services,
    servicesLoading,

    reviews,
    reviewsLoading,

    showing,
    showingEvents,
    showingReviews,

    setShowing,
    refresh,
  } = useUserProfile({
    userId,
    activeTab,
  });

  useHeader({
    pageName: PageNames.UserProfile,
    leftIcons: [
      {
        icon: 'arrow-left',
        onPress: () => navigation.goBack(),
      },
    ],
    rightComponent: (
      <SortingMenu
        title="Show"
        items={[
          {title: 'Events', onPress: () => setShowing(UserProfileTabs.Events)},
          {
            title: 'Services',
            onPress: () => setShowing(UserProfileTabs.Services),
          },
          {
            title: 'Reviews',
            onPress: () => setShowing(UserProfileTabs.Reviews),
          },
        ]}
        selected={showing}
      />
    ),
    title: `User Profile`,
    subTitle: profileUser?.userName,
    deps: [profileUser?.userId, showing],
  });

  if (loading || !profileUser) return <PageLoading />;

  const toEventDetails = (eventId: string) =>
    navigation.navigate(`EventDetails`, {eventId});
  const toServiceDetails = (serviceId: string) =>
    navigation.navigate(`ServiceDetails`, {serviceId});

  return (
    <PageScroll scrollRef={scrollRef} onRefresh={refresh}>
      <UserImage
        label={userInitials(profileUser)}
        title={profileUser.userName}
        subTitle={`${profileUser.firstName} ${profileUser.lastName}`}
      />
      <Spacing vertical={10} />

      <FormHeader
        title={`${profileUser.userName}'s ${showing}`}
        spaceUnder={20}
      />

      {showingEvents ? (
        eventsLoading ? (
          <LoadingCards />
        ) : events.length === 0 ? (
          <View style={[STYLES.center]}>
            <Text variant="titleMedium">
              {profileUser.userName} has no {showing.toLowerCase()} currently
            </Text>
          </View>
        ) : (
          events.map(event => (
            <EventCard
              key={event.eventId}
              onPress={() => toEventDetails(event.eventId)}
              {...event}
            />
          ))
        )
      ) : showingReviews ? (
        reviewsLoading ? (
          <LoadingCards />
        ) : reviews.length === 0 ? (
          <View style={[STYLES.center]}>
            <Text variant="titleMedium">
              {profileUser.userName} has no {showing.toLowerCase()} currently
            </Text>
          </View>
        ) : (
          reviews.map(rev => (
            <ReviewCard key={rev.reviewId} {...rev} fullSize />
          ))
        )
      ) : servicesLoading ? (
        <LoadingCards />
      ) : services.length === 0 ? (
        <View style={[STYLES.center]}>
          <Text variant="titleMedium">
            {profileUser.userName} has no {showing.toLowerCase()} currently
          </Text>
        </View>
      ) : (
        services.map(service => (
          <ServiceCard
            key={service.serviceId}
            onPress={() => toServiceDetails(service.serviceId)}
            {...service}
          />
        ))
      )}
    </PageScroll>
  );
};

export default UserProfile;
