import React, { createContext, PropsWithChildren, useContext } from "react";
import { IPayment, PaymentStatus, PaymentType } from "../../interfaces";

type PaymentProviderProps = {
  value: {
    payment: IPayment;
    isDeposit: boolean;
    isVendorPayment: boolean;
  };
};

type PaymentContext = {
  payment: IPayment;
  isDeposit: boolean;
  isVendorPayment: boolean;
};

const Context = createContext<PaymentContext>({
  payment: {
    paymentId: "",
    buyerId: "",
    sellerId: "",
    processingId: "",
    status: PaymentStatus.Failed,
    collected: false,
    price: 0,
    processingFee: 0,
    applicationFee: 0,
    total: 0,
    createdOn: 0,
    paymentType: PaymentType.VendorDeposit,
  },
  isDeposit: false,
  isVendorPayment: false,
});

export const usePaymentContext = () => useContext(Context);

export const PaymentProvider = ({
  value,
  children,
}: PropsWithChildren<PaymentProviderProps>) => {
  return <Context.Provider value={value}>{children}</Context.Provider>;
};
