import React, {act, useEffect} from 'react';
import useGetService from '../api/useGetService';
import {ServiceDetailsScreenProps} from '../../navigation/TypesScreens';
import {useUserStore} from '../../stores/useUserStore';
import useServiceApplicationDetails from './useServiceApplicationDetails';
import useGetReviews from '../api/useGetReviews';
import useGetUser from '../api/useGetUser';
import useGetEvent from '../api/useGetEvent';
import {isEventOver} from '../../utils/event';
import useGetEvents from '../api/useGetEvents';
import {EnlistableStatus} from '../../interfaces/enlistable';

type UseServiceDetails = ServiceDetailsScreenProps['route']['params'];

const useServiceDetails = ({
  serviceId,
  eventId,
  isAcceptable,
}: UseServiceDetails) => {
  const user = useUserStore(state => state.user);
  const {service, loading: serviceLoading} = useGetService({serviceId});
  const {user: organizer, loading: organizerLoading} = useGetUser({
    userId: service?.organizerId,
  });
  const {event, loading: eventLoading} = useGetEvent({eventId});
  const {events: userEvents, loading: userEventsLoading} = useGetEvents({
    eventIds: user.events,
  });

  const {reviews, loading: reviewsLoading} = useGetReviews({serviceId});

  const isServiceOrganizer = service?.organizerId === user.userId;
  const loading = serviceLoading || eventLoading || organizerLoading;

  const serviceApplicationHook = useServiceApplicationDetails({
    serviceId,
    eventId,
    event,
    service,
    isAcceptable,
  });

  const canReview = () => {
    if (!service) return false;
    if (userEventsLoading) return false;

    for (let eventId of service.events) {
      let foundEvent = userEvents.find(ev => ev.eventId === eventId);

      if (!foundEvent) continue;

      let foundVendor = foundEvent.vendors.find(
        vendor => vendor.serviceId === service.serviceId,
      );

      if (!foundVendor) continue;

      if (foundVendor.status !== EnlistableStatus.Accepted) continue;

      if (foundEvent.vendorsMustPay && !foundVendor.paymentId) continue;

      return true;
    }
    return false;
  };

  return {
    loading,
    service,
    event,
    organizer,
    isServiceOrganizer,
    reviews,
    reviewsLoading,
    canReview: canReview(),

    ...serviceApplicationHook,
  };
};

export default useServiceDetails;
