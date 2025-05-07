import {IAddress} from '../../interfaces/address';
import {IPayment} from '../../interfaces/payment';
import {PaymentKeys} from './usePaymentSheetTypes';

export type InitPaymentResponse = {
  keys: PaymentKeys;
  paymentInfo: IPayment;
};

export type InitPaymentParams = {
  paymentMethodId?: string;
  billingDetails?: {
    name: string;
    address: IAddress;
  };
};

// export type InitPaymentParams = {};
