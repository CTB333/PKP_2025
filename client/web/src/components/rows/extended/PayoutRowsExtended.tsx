import React from "react";
import { IPayout, IUser } from "../../../interfaces";
import { ExtendedRows } from "./ExtendedRows";
import { PayoutRows } from "../PayoutRows";

type PayoutRowsExtendedProps = {
  payouts: IPayout[];
  users: IUser[];
  emptyString?: string;
  onPress?: (payout: IPayout) => void;
};

export const PayoutRowsExtended = ({
  payouts,
  users,
  emptyString = "No payouts found",
  onPress,
}: PayoutRowsExtendedProps) => {
  return (
    <ExtendedRows showEmpty={payouts.length === 0} emptyString={emptyString}>
      <PayoutRows
        absolute={false}
        users={users}
        payouts={payouts}
        onPress={onPress}
      />
    </ExtendedRows>
  );
};
