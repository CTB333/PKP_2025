import React, {useCallback, useEffect} from 'react';
import {IService} from '../../interfaces/service';
import {IEvent} from '../../interfaces/event';
import toString, {cutString} from '../../utils/toString';
import {useUserStore} from '../../stores/useUserStore';
import useErrorSnackBar from '../snackbar/useErrorSnackBar';
import useLoadingError from '../utils/useLoadingError';
import useSocket from '../utils/useSocket';
import {EnlistableStatus} from '../../interfaces/enlistable';
import {isEventOver} from '../../utils/event';
import useFetch from '../utils/useFetch';

type UseServiceApplicationDetails = {
  serviceId: string;
  eventId?: string;
  isAcceptable?: boolean;
  service?: IService;
  event?: IEvent;
};

const useServiceApplicationDetails = ({
  serviceId,
  eventId,
  isAcceptable,
  service,
  event,
}: UseServiceApplicationDetails) => {
  const user = useUserStore(state => state.user);
  const isEventOrganizer =
    event && event.organizerId === user.userId ? true : false;

  const eventService = (event?.vendors ?? []).find(
    enlistable => enlistable.serviceId === serviceId,
  );
  const applicationDates = (event?.dates ?? []).filter(date =>
    (eventService?.dates ?? []).includes(date.dateId),
  );
  const isAcceptedAndFullyPaid =
    eventService?.status === EnlistableStatus.Accepted &&
    eventService.depositId !== undefined &&
    eventService.paymentId !== undefined; // Could cause problems if event does not accept payments

  const enlistedStatus = eventService
    ? eventService.status === EnlistableStatus.Accepted
      ? `Accepted into`
      : eventService.status === EnlistableStatus.Waiting
      ? `Applied to`
      : `Rejected from`
    : ``;
  // const subtitle = event ? `${enlistedStatus} ${event.title}` : undefined;

  const {
    loading: updateLoading,
    startLoad,
    endLoad,
    error,
    setError,
    clearErr,
  } = useLoadingError();
  useErrorSnackBar({error, clear: clearErr});

  const {post} = useFetch();

  const serviceInEvent = useCallback(() => {
    const isEnlisted =
      event?.vendors.find(
        enlistable =>
          enlistable.serviceId === service?.serviceId &&
          enlistable.status === EnlistableStatus.Accepted,
      ) !== undefined;
    const isWaiting =
      event?.vendors.find(
        enlistable =>
          enlistable.serviceId === service?.serviceId &&
          enlistable.status === EnlistableStatus.Waiting,
      ) !== undefined;
    const isRejected =
      event?.vendors.find(
        enlistable =>
          enlistable.serviceId === service?.serviceId &&
          enlistable.status === EnlistableStatus.Rejected,
      ) !== undefined;

    return {
      isEventOrganizer,
      isEnlisted,
      isWaiting,
      isRejected,
    };
  }, [toString(event), toString(service), isEventOrganizer]);

  const showButtons = useCallback(() => {
    const {isEnlisted, isWaiting, isRejected} = serviceInEvent();

    const eventIsNotOver = event && !isEventOver(event) ? true : false;

    const showAcceptService =
      isAcceptable && isEventOrganizer && isWaiting ? true : false; // Must be organizer viewing service and service marked as waiting and organizer event is not over
    const showRejectService =
      isAcceptable && isEventOrganizer && isWaiting ? true : false; // Must be organizer viewing service and service marked as waiting and organizer event is not over
    const showUnAcceptService =
      isAcceptable && isEventOrganizer && isEnlisted ? true : false; // Must be organizer viewing service and service marked as enlisted and organizer event is not over
    const showUnRejectService =
      isAcceptable && isEventOrganizer && isRejected ? true : false; // Must be organizer viewing service and service marked as rejected and organizer event is not over

    const eventService = event?.vendors.find(
      enlistable => enlistable.serviceId === service?.serviceId,
    );
    let managerCannotChange = false;

    if (event && eventService && event.vendorsMustPay) {
      // Event must be paid event for manager to change
      if (eventService.paymentId) managerCannotChange = true; // If vendors must pay the payment must be completed to secure service to event;
    }

    return {
      showAcceptService,
      showRejectService,
      showUnAcceptService,
      showUnRejectService,
      managerCannotChange,
    };
  }, [toString(event), toString(service), isEventOrganizer, isAcceptable]);

  const isServiceInEvent = serviceInEvent();
  const allButtonStatus = showButtons();

  const {isEnlisted, isWaiting, isRejected} = isServiceInEvent;

  const getServiceApplicationDates = useCallback(() => {
    if (!event || !service || !isEventOrganizer) return [];

    let dateIds: string[] = event.vendors
      .filter(enlistable => enlistable.serviceId === service.serviceId)
      .flatMap(enlistable => enlistable.dates);

    return event.dates.filter(date => dateIds.includes(date.dateId));
  }, [toString(event), toString(service), isEventOrganizer]);

  const isValidAction = (action: EnlistableStatus) => {
    if (!eventService)
      return setError(`Service could not be found in event vendors`);

    if (
      eventService.status === EnlistableStatus.Waiting &&
      action === EnlistableStatus.Waiting
    )
      return setError(`Application has not been accepted or rejected yet`);

    if (
      eventService.status === EnlistableStatus.Accepted &&
      action === EnlistableStatus.Accepted
    )
      return setError(`Application has allready been accepted`);

    if (
      eventService.status === EnlistableStatus.Rejected &&
      action === EnlistableStatus.Rejected
    )
      return setError(`Application has allready been rejected`);

    return true;
  };

  const updateServiceApplication = async (status: EnlistableStatus) => {
    if (!isAcceptable || !eventId) return;

    if (!isValidAction(status)) return;

    const data = {
      serviceId,
      eventId,
      userId: user.userId,
      status,
    };

    startLoad();

    const res = await post<{event: IEvent}>(
      `/event/vendor/update/status`,
      data,
    );

    endLoad();
    if (res.err || !res.data)
      return setError(res.err ?? `Internal service error`);

    // setEvent(res.data.event);
  };

  return {
    ...allButtonStatus,
    ...isServiceInEvent,
    isAcceptedAndFullyPaid,
    updateLoading,
    eventService,
    applicationDates,
    enlistedStatus,
    updateServiceApplication,
  };
};

export default useServiceApplicationDetails;
