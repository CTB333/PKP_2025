import { usePayoutsContext, useUsersContext } from "../../providers";
import { useNavigate, useParams } from "react-router";

export const usePayoutPage = () => {
  const { payoutId } = useParams();
  const navigate = useNavigate();

  const { payouts } = usePayoutsContext();
  const { users } = useUsersContext();

  const payout = payouts.find((payout) => payout.payoutId === payoutId);
  const user = users.find((user) => user.userId === payout?.userId);

  const toUser = () => user && navigate(`/admin/users/${user.userId}`);

  return {
    payout,
    user,

    toUser,
  };
};
