import { createContext, PropsWithChildren, useContext } from "react";
import { IEvent } from "../../interfaces";

type EventContext = {
  event: IEvent;
};

type EventProviderProps = {
  event: IEvent;
};

const Context = createContext<EventContext>({
  event: {
    eventId: "",
    title: "",
    desc: "",
    dates: [],
    organizerId: "",
    image: "",
    address: {
      state: "",
      street: "",
      city: "",
      country: "",
      postal: "",
      lat: 0,
      lng: 0,
    },
    vendors: [],
    vendorDesc: "",
    vendorCategories: [],
    vendorAppOpenUntil: 0,
    vendorCharge: 0,
    vendorDepositCharge: 0,
    vendorsMustPay: false,
    vendorsMustPayDeposit: false,
    lastUpdated: 0,
  },
});

export const useEventContext = () => useContext(Context);

export const EventProvider = ({
  event,
  children,
}: PropsWithChildren<EventProviderProps>) => {
  return <Context.Provider value={{ event }}>{children}</Context.Provider>;
};
