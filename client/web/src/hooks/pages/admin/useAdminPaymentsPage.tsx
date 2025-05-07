import { usePaymentsContext, useUsersContext } from "../../../providers";
import { IPayment } from "../../../interfaces";
import { useNavigate } from "react-router";

export const useAdminPaymentsPage = () => {
  const { users, loading: usersLoading, getUsers } = useUsersContext();
  const {
    payments,
    loading: paymentsLoading,
    getPayments,
  } = usePaymentsContext();

  const loading = usersLoading || paymentsLoading;

  const navigate = useNavigate();

  const reload = () => {
    getUsers();
    getPayments();
  };

  const toPayment = (payment: IPayment) => {
    navigate(`/admin/payments/${payment.paymentId}`);
  };

  return {
    users,
    payments,
    loading,
    reload,
    toPayment,
  };
};
