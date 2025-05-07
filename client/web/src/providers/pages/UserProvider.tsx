import React, { createContext, PropsWithChildren, useContext } from "react";
import { IUser, PayoutInfoBuisnessType } from "../../interfaces";

type UserProviderProps = {
  user: IUser;
};

type UserContext = {
  user: IUser;
};

const Context = createContext<UserContext>({
  user: {
    userId: "",
    userName: "",
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    dob: 0,
    password: "",
    events: [],
    services: [],
    paymentInfo: {
      customerId: "",
      paymentMethods: [],
      refundIds: [],
    },
    bankAccount: {
      bankAccountId: "",
      name: "",
      currency: "",
      last4: "",
      routingNumber: "",
      country: "",
      isValid: false,
    },
    payoutInfo: {
      buisnessType: PayoutInfoBuisnessType.Individual,
      structure: "",
      connectId: "",
      taxId: "",
      companyName: "",
      companyUrl: "",
      payouts: [],
      hasUrl: false,
      isValid: false,
    },
    notifications: [],
  },
});

export const useUserContext = () => useContext(Context);

export const UserProvider = ({
  user,
  children,
}: PropsWithChildren<UserProviderProps>) => {
  return <Context.Provider value={{ user }}>{children}</Context.Provider>;
};
