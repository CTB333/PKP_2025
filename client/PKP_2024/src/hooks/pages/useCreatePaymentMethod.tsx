import React, {useState} from 'react';
import {ICollectedCardDetails} from '../../interfaces/payment';
import {useForm} from 'react-hook-form';
import {useUserStore} from '../../stores/useUserStore';
import {useFormError} from '../utils/useFormError';
import {IAddress} from '../../interfaces/address';
import useLoadingError from '../utils/useLoadingError';
import toString from '../../utils/toString';
import useTimeoutEffect from '../utils/useTimeoutEffect';
import {FetchDataWithError} from '../types/useFetchTypes';
import useErrorSnackBar from '../snackbar/useErrorSnackBar';
import {confirmSetupIntent} from '@stripe/stripe-react-native';
import useSocket from '../utils/useSocket';
import {IUser} from '../../interfaces/user';
import useSuccessSnackBar from '../snackbar/useSuccessSnackBar';
import useFetch from '../utils/useFetch';

type CreatePaymentMethodData = {
  cardHolderName: string;
  cardName: string;
};

type UseCreatePaymentMethodProps = {
  goBack: () => void;
};

const useCreatePaymentMethod = ({goBack}: UseCreatePaymentMethodProps) => {
  const successMsg = useSuccessSnackBar();

  const {user, setUser} = useUserStore();

  const [clientSecret, setClientSecret] = useState<string | undefined>(
    undefined,
  );

  const [address, setAddress] = useState<IAddress | undefined>(undefined);
  const [cardDetails, setCardDetails] = useState<
    ICollectedCardDetails | undefined
  >(undefined);
  const [isDefault, setIsDefault] = useState(false);

  const {loading, startLoad, endLoad, error, setError, clear} =
    useLoadingError();
  useErrorSnackBar({error, clear});
  const {
    control,
    handleSubmit,
    formState: {errors, submitCount},
    clearErrors,
  } = useForm<CreatePaymentMethodData>({
    defaultValues: {
      cardName: `Card ${user.paymentInfo.paymentMethods.length + 1}`,
      cardHolderName: `${user.firstName} ${user.lastName}`,
    },
  });
  useFormError({errors, clearErrors, submitCount});

  const {post} = useFetch();

  useTimeoutEffect(() => {
    getKeys();
  }, []);

  const getKeys = () => {
    (async () => {
      const {data, err} = await post<
        FetchDataWithError<{setupIntent?: string}>
      >(`/payment/method/create`, {userId: user.userId});
      if (err) return keyError(err);
      if (data?.error) return keyError(data.error);
      if (data?.err) return keyError(data.err);

      if (!data?.setupIntent)
        return keyError(`Internal error, please try again later`);

      setClientSecret(data.setupIntent);
    })();
  };

  const keyError = (err: string) => {
    setError(err);
    goBack();
  };

  const isValid = () => {
    if (!address) return setError(`Missing Billing Details`);
    if (!cardDetails) return setError(`Missing Card Details`);
    if (!clientSecret) return setError(`Internal error, please try again`);

    return true;
  };

  const submit = handleSubmit(async ({cardHolderName, cardName}) => {
    if (!isValid()) return;

    startLoad();

    const {setupIntent, error} = await confirmSetupIntent(
      clientSecret!,
      {
        paymentMethodType: 'Card',
        paymentMethodData: {
          billingDetails: {
            address: {
              city: address!.city,
              country: address!.country,
              line1: address!.street,
              postalCode: address!.postal,
              state: address!.state,
            },
            email: user.email,
            name: cardHolderName,
            phone: user.phone,
          },
        },
      },
      {setupFutureUsage: 'OnSession'},
    );

    if (error) {
      endLoad();
      return setError(error.localizedMessage ?? error.message);
    }

    if (!setupIntent) {
      endLoad();
      return setError(`Internal error, could not complete request`);
    }

    let data = {
      userId: user.userId,
      cardName,
      cardHolderName,
      cardDetails,
      isDefault,
      paymentMethodId: setupIntent.paymentMethod?.id,
    };

    const res = await post<{user: IUser}>(`/user/payment/add`, data);

    endLoad();
    if (res.err || !res.data)
      return setError(res.err ?? 'Internal Service Error');

    setUser(res.data.user);
    successMsg(`Card added to profile`);
    goBack();
  });

  return {
    loading,
    clientSecret,
    cardDetails,
    control,
    address,
    isDefault,

    toggleDefault: () => setIsDefault(prev => !prev),
    setAddress,
    setCardDetails,
    submit,
  };
};

export default useCreatePaymentMethod;
