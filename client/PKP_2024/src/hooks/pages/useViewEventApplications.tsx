import React, {useState} from 'react';
import {EnlistableStatus} from '../../interfaces/enlistable';
import {IEvent} from '../../interfaces/event';
import useGetEvents from '../api/useGetEvents';
import useGetService from '../api/useGetService';
import {ApplicantViewing} from './useViewServiceApplicants';
import {UseDateRangeProps} from '../utils/useDateRange';

type UseViewEventApplications = {
  serviceId: string;
  dateRangeProps?: UseDateRangeProps;
};

const useViewEventApplications = ({
  serviceId,
  dateRangeProps,
}: UseViewEventApplications) => {
  const [viewing, setViewing] = useState<ApplicantViewing>(
    ApplicantViewing.All,
  );

  const {service, loading: serviceLoading} = useGetService({
    serviceId,
    fireOnNavigate: true,
  });
  const {
    events: allEvents,
    loading: eventsLoading,
    dateRangeHook,
  } = useGetEvents({
    eventIds: service?.events,
    all: false,
    dateRangeProps,
  });

  const isServiceWaiting = (event: IEvent) => {
    if (!service) return false;
    return (
      event.vendors.find(
        enlistable =>
          enlistable.serviceId === service.serviceId &&
          (enlistable.status === EnlistableStatus.Waiting ||
            enlistable.status == EnlistableStatus.Rejected),
      ) !== undefined
    );
  };

  const isServiceEnlisted = (event: IEvent) => {
    if (!service) return false;
    return (
      event.vendors.find(
        enlistable =>
          enlistable.serviceId === service.serviceId &&
          enlistable.status === EnlistableStatus.Accepted,
      ) !== undefined
    );
  };

  const filterFunction =
    viewing === ApplicantViewing.All
      ? (event: IEvent) => true
      : viewing === ApplicantViewing.Waiting
      ? isServiceWaiting
      : isServiceEnlisted;

  const events = [...allEvents].filter(filterFunction);

  const loading = serviceLoading || eventsLoading;

  return {dateRangeHook, service, events, loading, viewing, setViewing};
};

export default useViewEventApplications;
