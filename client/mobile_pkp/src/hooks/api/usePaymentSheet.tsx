import React from 'react';
import useLoadingError from '../utils/useLoadingError';
import {useStripe} from '@stripe/stripe-react-native';
import {useUserStore} from '../../stores/useUserStore';
import toString from '../../utils/toString';
import useSuccessSnackBar from '../snackbar/useSuccessSnackBar';
import useErrorSnackBar from '../snackbar/useErrorSnackBar';
import {InitPaymentResponse} from '../types/useEventPaymentTypes';
import {IPayment} from '../../interfaces/payment';

type PaymentKeys = {
  ephKey: string;
  intent: string;
  customerId: string;
};

type UsePaymentSheetProps =
  | {
      onSuccess?: () => void;
    }
  | undefined;

/**
 * Controls stripe's payment sheet
 */
const usePaymentSheet = (
  props: UsePaymentSheetProps = {onSuccess: () => {}},
) => {
  const successMsg = useSuccessSnackBar();

  const user = useUserStore(state => state.user);

  const {initPaymentSheet, presentPaymentSheet} = useStripe();

  const {error, setError, clear} = useLoadingError();
  useErrorSnackBar({error, clear});

  const initSheet = async (initPayment: {
    clientSecret: string;
    ephemeralKey: string;
  }) => {
    const {error} = await initPaymentSheet({
      merchantDisplayName: 'Pokopala, Inc.',
      customerId: user.paymentInfo.customerId,
      customerEphemeralKeySecret: initPayment.ephemeralKey,
      paymentIntentClientSecret: initPayment.clientSecret,
      defaultBillingDetails: {
        name: `${user.firstName} ${user.lastName}`,
        email: user.email,
        phone: user.phone,
      },
    });

    if (error) {
      console.log(`Stripe Init Error: ${toString(error)}`);
      setError(error.localizedMessage ?? error.message);
      return false;
    }

    return true;
  };

  const openPaymentSheet = async (initPayment: {
    clientSecret: string;
    ephemeralKey: string;
  }) => {
    const ready = await initSheet(initPayment);

    if (!ready) {
      return true;
    }

    const {error, paymentOption} = await presentPaymentSheet();

    if (error) {
      console.log(`Stripe Payment Sheet Error: ${toString(error)}`);
      setError(error.localizedMessage ?? error.message);
      return false;
    }

    successMsg(`Payment Confirmed`);

    if (props.onSuccess) props.onSuccess();

    return true;
  };

  return {
    // loading,
    openPaymentSheet,
  };
};

export default usePaymentSheet;
