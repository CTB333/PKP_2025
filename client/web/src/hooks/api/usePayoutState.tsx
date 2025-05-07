import { useEffect, useState } from "react";
import { IPayout } from "../../interfaces";
import { UserStateType } from "./useUserState";
import { toString } from "../../utility";

export type PayoutStateType = {
  payouts: IPayout[];
  loading: boolean;

  getPayouts: () => void;
};

export const usePayoutState = ({
  users,
  loading,
  getUsers,
}: UserStateType): PayoutStateType => {
  const [payouts, setPayouts] = useState<IPayout[]>([]);

  const userPayouts = users.flatMap((user) => user.payoutInfo.payouts);

  useEffect(() => {
    getPayouts();
  }, [toString(userPayouts)]);

  const getPayouts = () => {
    setPayouts(userPayouts);
  };

  return {
    payouts,
    loading,

    getPayouts,
  };
};
