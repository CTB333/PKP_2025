import { usePayoutsContext, useUsersContext } from "../../../providers";
import { useNavigate } from "react-router";
import { IPayout } from "../../../interfaces";

export const useAdminPayoutsPage = () => {
  const { users, loading: usersLoading, getUsers } = useUsersContext();
  const { payouts } = usePayoutsContext();

  const loading = usersLoading;

  const navigate = useNavigate();

  const reload = () => {
    getUsers();
  };

  const toPayout = (payout: IPayout) => {
    navigate(`/admin/payouts/${payout.payoutId}`);
  };

  return {
    users,
    payouts,
    loading,
    reload,
    toPayout,
  };
};
