import React from 'react';
import OutlinedCard from './OutlinedCard';
import {IPayment} from '../../interfaces/payment';
import {IEvent} from '../../interfaces/event';
import {cutString} from '../../utils/toString';

type PaymentCardProps = {
  payment: IPayment;
  event?: IEvent;
};

const PaymentCard = ({payment, event}: PaymentCardProps) => {
  return (
    <OutlinedCard
      title={`${event ? 'Event ' : ''}Payment - $${payment.total.toFixed(2)}`}
      subTitle={event ? `For ${cutString(event.title, 25)}` : ''}
    />
  );
};

export default PaymentCard;
