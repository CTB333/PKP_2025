import { useEffect, useState } from "react";
import { IPayment } from "../../interfaces";
import { useLoadingError } from "../utils";
import { useApi } from "./useApi";

export type PaymentStateType = {
  payments: IPayment[];
  loading: boolean;

  getPayments: () => void;
};

export const usePaymentState = (): PaymentStateType => {
  const [payments, setPayments] = useState<IPayment[]>([]);

  const [loadingState, errorState] = useLoadingError();
  const { postGetPayments } = useApi();

  useEffect(() => {
    getPayments();
  }, []);

  const getPayments = () => {
    loadingState.startLoad();

    postGetPayments((response) => {
      loadingState.endLoad();

      if (response.err || !response.data)
        return errorState.setErr(response?.err ?? `Internal Service Error`);

      setPayments(response.data.payments);
    });
  };

  return {
    payments,
    loading: loadingState.loading,

    getPayments,
  };
};
