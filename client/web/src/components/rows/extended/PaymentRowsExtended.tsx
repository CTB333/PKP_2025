import React from "react";
import { ExtendedRows } from "./ExtendedRows";
import { IPayment, IUser } from "../../../interfaces";
import { PaymentRows } from "../PaymentRows";

type PaymentRowsExtendedProps = {
  payments: IPayment[];
  users: IUser[];
  emptyString?: string;
  onPress?: (payment: IPayment) => void;
};

export const PaymentRowsExtended = ({
  payments,
  users,
  emptyString = "No payments found",
  onPress,
}: PaymentRowsExtendedProps) => {
  return (
    <ExtendedRows showEmpty={payments.length === 0} emptyString={emptyString}>
      <PaymentRows
        absolute={false}
        users={users}
        payments={payments}
        onPress={onPress}
      />
    </ExtendedRows>
  );
};
