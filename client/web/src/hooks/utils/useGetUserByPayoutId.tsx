import { useCallback } from "react";
import { IUser } from "../../interfaces";
import { toString } from "../../utility";

type UseGetUserByPayoutId = {
  users?: IUser[];
};

export const useGetUserByPayoutId = ({ users }: UseGetUserByPayoutId) => {
  const getUserByPayoutId = useCallback(
    (payoutId: string) => {
      if (!users) return undefined;
      return users.find((user) =>
        user.payoutInfo.payouts
          .map((payout) => payout.payoutId)
          .includes(payoutId)
      );
    },
    [toString(users)]
  );

  return getUserByPayoutId;
};
