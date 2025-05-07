import { useNavigate } from "react-router";
import { IPayment } from "../../interfaces";
import {
  useEventContext,
  usePaymentsContext,
  useUsersContext,
} from "../../providers";
import { useGetEventPayments } from "../utils";
import { useEventPaymentsChart } from "./";

export const useEventPayments = () => {
  const navigate = useNavigate();

  const { users } = useUsersContext();
  const { event } = useEventContext();
  const { payments } = usePaymentsContext();

  const chartProps = useEventPaymentsChart({ event, payments });
  const {
    payments: { all: allEventPayments },
  } = useGetEventPayments({ event, payments });

  const toPayment = (payment: IPayment) =>
    navigate(`/admin/payments/${payment.paymentId}`);

  return {
    chartProps,
    allEventPayments,
    users,
    event,
    toPayment,
  };
};
