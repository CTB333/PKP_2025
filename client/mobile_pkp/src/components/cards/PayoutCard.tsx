import React from 'react';
import OutlinedCard from './OutlinedCard';
import {IPayout} from '../../interfaces/payout';

type PayoutCardProps = {
  payout: IPayout;
};

const PayoutCard = ({payout}: PayoutCardProps) => {
  return (
    <OutlinedCard
      title={`Payout - $${payout.amount.toFixed(2)}`}
      titleBold
      subTitle={`${payout.bankAccount.name} - ${new Date(
        payout.createdOn,
      ).toLocaleDateString()}`}
    />
  );
};

export default PayoutCard;
