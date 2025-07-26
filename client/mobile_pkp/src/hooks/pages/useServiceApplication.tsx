import {useCallback, useEffect, useRef, useState} from 'react';
import useGetEvents from '../api/useGetEvents';
import {produce} from 'immer';
import useLoadingError from '../utils/useLoadingError';
import {IEvent} from '../../interfaces/event';
import {IServiceDatesDto} from '../../interfaces/service';
import {useUserStore} from '../../stores/useUserStore';
import usePaymentSheet from '../api/usePaymentSheet';
import useServiceApplicationModals from '../utils/useServiceApplicationModals';
import useEventPayment from '../api/useEventPayment';
import {useLoading} from '../utils/useLoading';
import {ICardDetails, IPayment} from '../../interfaces/payment';
import {IAddress} from '../../interfaces/address';
import {useGetServices} from '../api/useGetServices';
import useCheckoutSheet from '../components/useCheckoutSheet';
import useSuccessSnackBar from '../snackbar/useSuccessSnackBar';
import useSocket from '../utils/useSocket';
import toString from '../../utils/toString';
import useErrorSnackBar from '../snackbar/useErrorSnackBar';
import useFetch from '../utils/useFetch';
import useConfirmPaymentMethod from '../components/useConfirmPaymentMethod';
import useStateRef from '../utils/useStateRef';
import {PaymentIntentMetaData} from '../../interfaces/stripeServiceTypes';

type UseServiceApplication = {
  eventId: string;
  prevApplicant?: boolean;
  navigate: () => void;
};

export const useServiceApplication = ({
  eventId,
  prevApplicant,
  navigate,
}: UseServiceApplication) => {
  const {user} = useUserStore();

  const successMsg = useSuccessSnackBar();

  const {events, loading: eventLoading} = useGetEvents({
    eventIds: [eventId],
    all: false,
  });
  const event = events.length > 0 ? events[0] : undefined;
  const dates = event?.dates ?? [];

  const {services, loading: servicesLoading} = useGetServices({
    all: false,
    fireOnNavigate: true,
    serviceIds: user.services,
  });

  const {post} = useFetch();

  const serviceApplicationModals = useServiceApplicationModals();

  const [paymentId, setPaymentId] = useState<string | undefined>(undefined);
  const [validationPaymentId, setValidationPaymentId] = useState<
    string | undefined
  >(undefined);

  const [serviceId, setServiceId] = useState<string | undefined>(undefined);
  const [serviceDates, setServiceDates] = useState<IServiceDatesDto[]>([]);
  const [chosenDates, setChosenDates] = useState<string[]>([]);
  const selectedServices = serviceDates.map(v => v.serviceId);

  const {
    loading: paymentLoading,
    startLoad: startPaymentLoad,
    endLoad: endPaymentLoad,
  } = useLoading();
  const {openPaymentSheet} = usePaymentSheet(); // stripe payment sheet
  const {depositFees: fees, initDepositPayment} = useEventPayment({event});
  const {confirmPaymentMethod} = useConfirmPaymentMethod();
  const {
    name,
    address,
    usingMethod,
    open: openCheckout, // Payment Process Step 1
    close: closeCheckout,
  } = useCheckoutSheet({
    // Bottom Sheet for Checkout Information
    sheetProps: {
      loading: paymentLoading,
      submitNewCard: () => submitNewCard(), // Payment Process Step 2
      submitMethod: () => submitMethod(), // Payment Process Step 2
      items: fees
        ? [
            {title: 'Deposit price', price: fees.originalPrice},
            {
              title: 'Processing fee',
              price: fees.processingFee + fees.applicationFee,
            },
          ]
        : [],
      end: fees
        ? {title: 'Subtotal', price: fees.total, bold: true}
        : undefined,
    },
  });

  const isRemoving = prevApplicant && serviceDates.length === 0 ? true : false;
  const isRemovingRef = useRef(
    prevApplicant && serviceDates.length === 0 ? true : false,
  );

  const appliedServices =
    event?.vendors.filter(service => service.applicantId === user.userId) ?? [];
  const depositPaid =
    event?.vendors.find(enlistable => enlistable.applicantId === user.userId)
      ?.depositId !== undefined; // Could cause problems if event does not accept payments

  useEffect(() => {
    let serviceDate = serviceDates.find(v => v.serviceId === serviceId);
    if (serviceDate) setChosenDates(serviceDate.dates);
  }, [serviceId, event?.eventId]);

  useEffect(() => {
    if (prevApplicant) findPrevApplication();
  }, [prevApplicant, event?.eventId]);

  useEffect(() => {
    isRemovingRef.current =
      prevApplicant && serviceDates.length === 0 ? true : false;
  }, [isRemoving]);

  useEffect(() => {
    if (validationPaymentId) createApplication(validationPaymentId);
  }, [validationPaymentId]);

  const findPrevApplication = () => {
    if (!user || !event) return;
    const userId = user.userId;
    const vendors = event.vendors;

    const uniqueServices: IServiceDatesDto[] = vendors
      .filter(enlistable => enlistable.applicantId === userId)
      .map(enlistable => ({
        serviceId: enlistable.serviceId,
        dates: enlistable.dates,
      }));

    setServiceDates(uniqueServices);
  };

  const {
    loading: applicationLoading,
    error,
    clear,
    setError,
    setLoading: setApplicationLoading,
  } = useLoadingError();
  useErrorSnackBar({error, clear});
  const loading = eventLoading || servicesLoading;

  useSocket(
    `/event/payment/success`,
    (metaData: PaymentIntentMetaData) => {
      setValidationPaymentId(metaData.paymentId);
    },
    () => {},
  );

  const selectUnselectService = (selectedId: string) => {
    if (serviceId === selectedId) {
      closeSelectModal();
      return;
    }

    serviceApplicationModals.openSelectModal();
    setServiceId(selectedId);
  };

  const selectUnselectDate = (dateId: string) => {
    setChosenDates(prev =>
      produce(prev, draft => {
        if (draft.includes(dateId)) return draft.filter(id => id !== dateId);
        draft.push(dateId);
      }),
    );
  };

  const createUpdateServiceDates = () => {
    if (serviceId === undefined) {
      setError(`Please select a service to apply with.`);
      return;
    }

    const serviceDate: IServiceDatesDto = {
      serviceId,
      dates: chosenDates,
    };

    setServiceDates(prev =>
      produce(prev, draft => {
        if (chosenDates.length === 0)
          return draft.filter(v => v.serviceId !== serviceDate.serviceId);

        let index = draft.findIndex(v => v.serviceId === serviceDate.serviceId);
        if (index !== -1) {
          draft[index] = serviceDate;
          return;
        }

        draft.push(serviceDate);
      }),
    );

    closeSelectModal();
  };

  const closeSelectModal = () => {
    serviceApplicationModals.closeSelectModalState();
    setServiceId(undefined);
    setChosenDates([]);
  };

  const isValid = () => {
    if (!prevApplicant && serviceDates.length === 0) {
      return setError(`Please select a service to apply with.`);
    }

    return true;
  };

  const createApplication = async (validationPaymentIdParam?: string) => {
    if (!isValid()) return;

    if (validationPaymentIdParam && validationPaymentIdParam !== paymentId)
      return;

    setApplicationLoading(true);

    let response = await post<{event: IEvent}>(`/event/vendor/create`, {
      eventId,
      services: serviceDates,
      userId: user.userId,
      paymentId,
    });

    setApplicationLoading(false);

    if (response.err || !response.data)
      return setError(response.err ?? `Internal Service Error`);

    closeAllModals();
    successMsg(
      `Application ${
        serviceDates.length === 0
          ? `removed`
          : appliedServices?.length > 0
          ? `updated`
          : `sent`
      }`,
    );
    navigate();
  };

  const submitNewCard = async () => {
    const isNewCardValid = () => {
      if (name.length === 0) return setError(`Missing card holder name`);
      if (!address) return setError(`Missing billing address`);

      return true;
    };

    if (!isValid() || !fees) return;
    if (!isNewCardValid()) return;

    startPaymentLoad();

    const eventDepositPaymentInfo = await initDepositPayment({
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

    const paymentSuccess = await openPaymentSheet(eventDepositPaymentInfo);

    endPaymentLoad();

    if (paymentSuccess) closeCheckout();
  };

  const submitMethod = async () => {
    if (!isValid()) return;
    if (!usingMethod) return setError(`Please select a payment method`);

    startPaymentLoad();
    const eventDepositPaymentInfo = await initDepositPayment({
      paymentMethodId: usingMethod.paymentMethodId,
    });

    setPaymentId(eventDepositPaymentInfo?.paymentId);

    if (!eventDepositPaymentInfo) {
      endPaymentLoad();
      return;
    }

    let paymentConfirmed = true;

    await confirmPaymentMethod(
      eventDepositPaymentInfo.paymentId,
      usingMethod.paymentMethodId,
      err => {
        paymentConfirmed = false;
        console.log(`Stripe Submit Method Error: ${err}`);
        setError(err);
      },
    );

    endPaymentLoad();

    if (paymentConfirmed) closeCheckout();
  };

  const onFAB = () => {
    if (!event) return;

    if (prevApplicant && !isRemoving)
      return serviceApplicationModals.openApplyWarning(); // Updating services causes re-acceptance to event requirment

    if (!depositPaid && (event.vendorsMustPay || event.vendorsMustPayDeposit))
      // Event requires a deposit or has a payment attatched
      return serviceApplicationModals.openDepositNoticeModal(); // Tell user our rules for service application deposit's and fee payments

    // Event is free
    createApplication();
  };

  const closeAllModals = () => {
    serviceApplicationModals.closeApplyWarning();
    serviceApplicationModals.closeDepositNoticeModal();
    serviceApplicationModals.closeSelectModalState();
    closeCheckout();
  };

  return {
    event,
    dates,
    services,
    loading,
    applicationLoading,
    isRemoving,

    paymentLoading,
    fees,
    depositPaid,

    selectedServices,
    chosenDates,

    ...serviceApplicationModals,

    closeAllModals,

    openCheckout,
    // closeCheckout,

    createUpdateServiceDates,
    closeSelectModal,

    selectUnselectService,
    selectUnselectDate,

    createApplication,
    // submitSocket,
    onFAB,
  };
};
