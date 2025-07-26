import React, {useEffect, useState} from 'react';
import {EventServiceManagerScreenProps} from '../../navigation/TypesScreens';
import {useUserStore} from '../../stores/useUserStore';
import useGetEvent from '../api/useGetEvent';
import useGetService from '../api/useGetService';
import useEventPayment from '../api/useEventPayment';
import usePaymentSheet from '../api/usePaymentSheet';
import useCheckoutSheet from '../components/useCheckoutSheet';
import useIsOpenArray from '../utils/useIsOpenArray';
import {IPayment} from '../../interfaces/payment';
import useLoadingError from '../utils/useLoadingError';
import useErrorSnackBar from '../snackbar/useErrorSnackBar';
import useSocket from '../utils/useSocket';
import useSuccessSnackBar from '../snackbar/useSuccessSnackBar';
import useGetEventServicePayments from '../api/useGetEventServicePayments';
import useErrorSnack from '../snackbar/useErrorSnack';
import {PaymentIntentMetaData} from '../../interfaces/stripeServiceTypes';
import useConfirmPaymentMethod from '../components/useConfirmPaymentMethod';
import {useLoading} from '../utils/useLoading';
import useFetch from '../utils/useFetch';
import {IEvent} from '../../interfaces/event';
import {useModalState} from '../utils/useModalState';
import useViewNotifications from '../api/useViewNotifications';
import {NotificationAction} from '../../interfaces/notifications';
import useTimeoutEffect from '../utils/useTimeoutEffect';

type UseEventServiceManagerProps =
  EventServiceManagerScreenProps['route']['params'] & {
    goBack: () => void;
  };

const useEventServiceManager = ({
  eventId,
  serviceId,
  goBack,
}: UseEventServiceManagerProps) => {
  const user = useUserStore(state => state.user);

  const successMsg = useSuccessSnackBar();

  const {
    event,
    loading: eventLoading,
    getEvent,
    setEvent,
  } = useGetEvent({
    eventId,
    fireOnNavigate: true,
  });
  const {service, loading: serviceLoading} = useGetService({
    serviceId,
    fireOnNavigate: true,
  });

  const pageLoading = eventLoading || serviceLoading;
  const eventService = event?.vendors.find(
    enlistable => enlistable.serviceId === serviceId,
  );

  const {
    deposit: eventDeposit,
    vendorPayment: eventPayment,
    loading: paymentsLoading,
    error: paymentsError,
    clearErr: clearPaymentsError,
  } = useGetEventServicePayments({service: eventService, fireOnNavigate: true});
  useErrorSnack(paymentsError, clearPaymentsError);

  const {
    loading: paymentLoading,
    startLoad: startPaymentLoad,
    endLoad: endPaymentLoad,
    error,
    clear,
    setError,
  } = useLoadingError();
  useErrorSnackBar({error, clear});

  const {
    loading: removeLoad,
    startLoad: startRemoveLoad,
    endLoad: endRemoveLoad,
  } = useLoading();
  const {post} = useFetch();

  const {
    isModalOpen: showEventEdited,
    openModal: openEventEdited,
    closeModal: _closeEventEdited,
  } = useModalState();

  const {initPayment, paymentFees: fees} = useEventPayment({event, service});
  const {
    usingMethod,
    name,
    address,
    open: openCheckout, // Payment Process Step 1
    close: closeCheckout,
  } = useCheckoutSheet({
    sheetProps: {
      loading: paymentLoading,
      items: fees
        ? [
            {title: 'Application price', price: fees.originalPrice},
            {
              title: 'Processing fee',
              price: fees.processingFee + fees.applicationFee,
            },
          ]
        : [],
      end: fees
        ? {title: 'Subtotal', price: fees.total, bold: true}
        : undefined,
      submitNewCard: () => onSubmitNewCard(),
      submitMethod: () => onSubmitMethod(),
    },
  });
  const {openPaymentSheet} = usePaymentSheet({
    onSuccess: () => {},
  });

  const {loading: confirmPaymentMethodLoading, confirmPaymentMethod} =
    useConfirmPaymentMethod();

  const {
    viewNotifications: _viewNotifications,
    error: notifError,
    clear: clearNotifError,
  } = useViewNotifications();
  useErrorSnackBar({error: notifError, clear: clearNotifError});

  const [accordionOpen, _, __, toggleAccordion] = useIsOpenArray(true);

  const [validationPaymentId, setValidationPaymentId] = useState<
    string | undefined
  >(undefined);
  const [paymentId, setPaymentId] = useState<string | undefined>();

  const eventDates = event?.dates ?? [];
  const applicationDates = eventDates.filter(
    date => eventService?.dates.includes(date.dateId) ?? false,
  );

  const eventHasChangedNotifications = user.notifications.filter(
    notif =>
      notif.action === NotificationAction.EventEdited &&
      notif.data?.serviceId === serviceId &&
      notif.data.eventId === eventId &&
      !notif.viewed,
  );

  const eventAttended = (event?.dates ?? [])
    .filter(eventDate => (eventService?.dates ?? []).includes(eventDate.dateId))
    .every(eventDate => eventDate.end < new Date().getTime());

  useSocket(
    `/event/payment/success`,
    async (metaData: PaymentIntentMetaData) => {
      if (metaData.eventId !== eventId) return;

      setValidationPaymentId(metaData.paymentId);
    },
    () => {},
  );

  useEffect(() => {
    if (validationPaymentId === undefined) return () => {};

    if (validationPaymentId === paymentId) {
      (async () => {
        await getEvent();
        successMsg(`Event fee paid`);
      })();
    }

    setValidationPaymentId(undefined);
  }, [validationPaymentId]);

  useEffect(() => {
    if (showEventEdited || eventHasChangedNotifications.length === 0) return;

    openEventEdited();
  }, [eventHasChangedNotifications.length]);

  useTimeoutEffect(
    () => {
      if (pageLoading) return;

      if (eventService && event) return;

      goBack();
    },
    [pageLoading],
    250,
  );

  const closeEventEdited = async () => {
    if (eventHasChangedNotifications.length === 0) return;

    _closeEventEdited();

    await _viewNotifications(
      eventHasChangedNotifications.map(notif => notif.notificationId),
    );
  };

  const onSubmitNewCard = async () => {
    const isNewCardValid = () => {
      if (name.length === 0) return setError(`Missing card holder name`);
      if (!address) return setError(`Missing billing address`);

      return true;
    };

    if (!isNewCardValid()) return;

    startPaymentLoad();
    const eventDepositPaymentInfo = await initPayment({
      billingDetails: {
        name,
        address: address!,
      },
    });

    setPaymentId(eventDepositPaymentInfo?.paymentId);

    if (!eventDepositPaymentInfo) {
      endPaymentLoad();
      return;
    }

    await openPaymentSheet(eventDepositPaymentInfo);
    endPaymentLoad();
    closeCheckout();
  };

  const onSubmitMethod = async () => {
    if (!usingMethod) return setError(`Please select a payment method`);

    startPaymentLoad();
    const eventDepositPaymentInfo = await initPayment({
      paymentMethodId: usingMethod.paymentMethodId,
    });

    setPaymentId(eventDepositPaymentInfo?.paymentId);

    if (!eventDepositPaymentInfo) {
      endPaymentLoad();
      return;
    }

    const paymentSuccess = await confirmPaymentMethod(
      eventDepositPaymentInfo.paymentId,
      usingMethod.paymentMethodId,
      err => {
        console.log(`Error: ${err}`);
        setError(err);
      },
    );

    endPaymentLoad();

    if (paymentSuccess) closeCheckout();
  };

  const removeEventService = async () => {
    if (!event) return;

    startRemoveLoad();

    const res = await post<{event: IEvent; refunded: boolean}>(
      '/event/vendor/remove',
      {
        eventId: event.eventId,
        serviceId,
        userId: user.userId,
      },
    );

    endRemoveLoad();
    if (res.err || !res.data)
      return setError(res.err ?? 'Internal service error');

    const message = res.data.refunded
      ? 'Service removed from event and event fees have been refunded'
      : 'Service removed from event';

    successMsg(message);
    goBack();
  };

  const closeAllModals = () => {
    closeCheckout();
    closeEventEdited();
  };

  return {
    event,
    service,
    eventService,
    eventDeposit,
    eventPayment,
    pageLoading,
    accordionOpen,
    removeLoad,
    eventDates,
    applicationDates,
    eventAttended,

    showEventEdited,
    openEventEdited,
    closeEventEdited,

    closeAllModals,
    openCheckout,
    toggleAccordion,
    removeEventService,
  };
};

export default useEventServiceManager;
