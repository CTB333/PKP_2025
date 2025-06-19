import React, {useRef, useState} from 'react';
import useErrorSnackBar from '../snackbar/useErrorSnackBar';
import useGetEvents from '../api/useGetEvents';
import useGetReviews from '../api/useGetReviews';
import useGetUser from '../api/useGetUser';
import {useGetServices} from '../api/useGetServices';
import {ScrollView} from 'react-native';
import {UserProfileTabs} from '../../pages/UserFlow/UserProfile';

type UseUserProfile = {
  userId: string;
  activeTab: UserProfileTabs;
};

const useUserProfile = ({userId, activeTab}: UseUserProfile) => {
  const scrollRef = useRef<ScrollView>(null);
  const {user: profileUser, loading, error, clearErr} = useGetUser({userId});
  useErrorSnackBar({error, clear: clearErr});

  const {
    events,
    loading: eventsLoading,
    getEvents,
  } = useGetEvents({
    all: false,
    eventIds: profileUser?.events,
    fireOnNavigate: false,
  });
  const {
    services,
    loading: servicesLoading,
    getServices,
  } = useGetServices({
    serviceIds: profileUser?.services,
    all: false,
    fireOnNavigate: false,
  });
  const {
    reviews,
    loading: reviewsLoading,
    getReviews,
  } = useGetReviews({subjectId: profileUser?.userId});

  const [showing, setShowing] = useState<UserProfileTabs>(activeTab);
  const showingEvents = showing.toLowerCase().includes('events');
  const showingReviews = showing.toLowerCase().includes('reviews');

  const refresh = () => {
    if (showingEvents) getEvents();
    else if (showingReviews) getReviews();
    else getServices();

    scrollRef.current &&
      scrollRef.current.scrollTo({x: 0, y: 0, animated: true});
  };

  return {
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
  };
};

export default useUserProfile;
