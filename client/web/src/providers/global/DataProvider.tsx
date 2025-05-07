import { createContext, PropsWithChildren, useContext } from "react";
import {
  useEventState,
  EventStateType,
  UserStateType,
  useUserState,
  ServiceStateType,
  useServiceState,
  AdminStateType,
  useAdminState,
  usePayoutState,
  PayoutStateType,
  usePaymentState,
  PaymentStateType,
  useReviewState,
  ReviewStateType,
  useTimeoutEffect,
  useApi,
  useRefreshState,
  RefreshStateType,
} from "../../hooks";
import { toString } from "../../utility";

type DataProviderContext = {
  eventState: EventStateType;
  userState: UserStateType;
  serviceState: ServiceStateType;
  adminState: AdminStateType;
  payoutState: PayoutStateType;
  paymentState: PaymentStateType;
  reviewState: ReviewStateType;

  refreshState: RefreshStateType;
};

const Context = createContext<DataProviderContext>({
  eventState: {
    events: [],
    loading: false,

    getEvents: () => {},
  },
  userState: {
    users: [],
    loading: false,

    getUsers: () => {},
  },
  serviceState: {
    services: [],
    loading: false,

    getServices: () => {},
  },
  adminState: {
    admins: [],
    loading: false,

    getAdmins: () => {},
  },
  payoutState: {
    payouts: [],
    loading: false,

    getPayouts: () => {},
  },
  paymentState: {
    payments: [],
    loading: false,

    getPayments: () => {},
  },
  reviewState: {
    reviews: [],
    loading: false,

    getReviews: () => {},
  },

  refreshState: {
    loading: false,
    refresh: () => {},
  },
});

export const useEventsContext = () => useContext(Context).eventState;
export const useUsersContext = () => useContext(Context).userState;
export const useServicesContext = () => useContext(Context).serviceState;
export const useAdminsContext = () => useContext(Context).adminState;
export const usePayoutsContext = () => useContext(Context).payoutState;
export const usePaymentsContext = () => useContext(Context).paymentState;
export const useReviewsContext = () => useContext(Context).reviewState;
export const useDataRefresh = () => useContext(Context).refreshState;
export const useData = () => useContext(Context);

export const DataProvider = ({ children }: PropsWithChildren<{}>) => {
  const userState = useUserState();
  const eventState = useEventState();
  const serviceState = useServiceState();
  const paymentState = usePaymentState();
  const payoutState = usePayoutState(userState);
  const adminState = useAdminState();
  const reviewState = useReviewState();

  const refreshState = useRefreshState(() => {
    userState.getUsers();
    eventState.getEvents();
    serviceState.getServices();
    paymentState.getPayments();
    payoutState.getPayouts();
    adminState.getAdmins();
    reviewState.getReviews();
  });

  useTimeoutEffect(
    () => {
      // logData(`Events`, eventState.events);
      // logData(`Services`, serviceState.services);
      // logData(`Payments`, paymentState.payments);
      // logData(`Payouts`, payoutState.payouts);
      // logData(`Users`, userState.users);
      // logData(`Admins`, adminState.admins);
      // logData(`Reviews`, reviewState.reviews);
    },
    [
      eventState.events.length,
      serviceState.services.length,
      paymentState.payments.length,
      payoutState.payouts.length,
      userState.users.length,
      adminState.admins.length,
      reviewState.reviews.length,
    ],
    500
  );

  return (
    <Context.Provider
      value={{
        eventState,
        userState,
        serviceState,
        adminState,
        payoutState,
        paymentState,
        reviewState,

        refreshState,
      }}
    >
      {children}
    </Context.Provider>
  );
};
