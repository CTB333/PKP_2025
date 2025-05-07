import React from "react";
import { IPayout, IUser } from "../../interfaces";
import { CardRows } from "./";
import { PayoutCard } from "../cards";
import { useGetUserByPayoutId } from "../../hooks";

type PayoutRowsProps = {
  payouts: IPayout[];
  users?: IUser[];
  absolute?: boolean;
  onPress?: (payout: IPayout) => void;
};

export const PayoutRows = ({
  payouts,
  absolute,
  users,
  onPress,
}: PayoutRowsProps) => {
  const getUser = useGetUserByPayoutId({ users });
  return (
    <CardRows
      absolute={absolute}
      data={payouts}
      mapRow={(payout) => (
        <PayoutCard
          key={payout.payoutId}
          payout={payout}
          user={getUser(payout.payoutId)}
          onPress={() => onPress && onPress(payout)}
        />
      )}
    />
  );
};
