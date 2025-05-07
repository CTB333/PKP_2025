import React from "react";
import { IPayment, IUser } from "../../interfaces";
import { CardRows } from "./";
import { useGetUserById } from "../../hooks";
import { PaymentCard } from "../cards";

type PaymentRowsProps = {
  payments: IPayment[];
  users?: IUser[];
  absolute?: boolean;

  onPress?: (payment: IPayment) => void;
};

export const PaymentRows = ({
  payments,
  users,
  absolute,
  onPress,
}: PaymentRowsProps) => {
  const getUserById = useGetUserById({ users });
  return (
    <CardRows
      absolute={absolute}
      data={payments}
      mapRow={(payment) => (
        <PaymentCard
          key={payment.paymentId}
          payment={payment}
          buyer={getUserById(payment.buyerId)}
          seller={getUserById(payment.sellerId)}
          onPress={() => onPress && onPress(payment)}
        />
      )}
    />
  );
};
