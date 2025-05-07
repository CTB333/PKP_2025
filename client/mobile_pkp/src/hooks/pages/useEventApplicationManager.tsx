import React from 'react';
import useGetEvent from '../api/useGetEvent';
import {useUserStore} from '../../stores/useUserStore';
import {useGetServices} from '../api/useGetServices';

type UseEventApplicationManagerProps = {
  eventId: string;
};

const useEventApplicationManager = ({
  eventId,
}: UseEventApplicationManagerProps) => {
  const user = useUserStore(state => state.user);

  const {event, loading: eventLoading} = useGetEvent({
    eventId,
    fireOnNavigate: true,
  });

  const serviceIds = (event?.vendors ?? [])
    .filter(enlistable => user.services.includes(enlistable.serviceId))
    .map(enlistable => enlistable.serviceId);
  const {services, loading: servicesLoading} = useGetServices({
    serviceIds,
    fireOnNavigate: true,
    all: false,
  });

  const loading = eventLoading || servicesLoading;

  return {event, services, loading};
};

export default useEventApplicationManager;
