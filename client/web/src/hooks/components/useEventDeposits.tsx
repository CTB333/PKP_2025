import {
  useEventContext,
  usePaymentsContext,
  useUsersContext,
} from "../../providers";
import { useGetUserById } from "../utils";

export const useEventDeposits = () => {
  const { event } = useEventContext();
  const { users } = useUsersContext();
  const { payments: allPayments } = usePaymentsContext();

  const getUserById = useGetUserById({ users });

  const vendors = event.vendors.filter((vendor) => vendor.depositId);
  const depositIds = vendors.map((vendor) => vendor.depositId) as string[];

  const deposits = allPayments.filter((payment) =>
    depositIds.includes(payment.paymentId)
  );

  return {
    deposits,

    getUserById,
  };
};
