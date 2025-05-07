import React, {useEffect, useState} from 'react';
import CheckoutSheet, {
  CheckoutSheetProps,
} from '../../components/bottomSheets/CheckoutSheet';
import toString from '../../utils/toString';
import {useBottomSheet} from '../../context/BottomSheetProvider';
import {IAddress} from '../../interfaces/address';
import {useUserStore} from '../../stores/useUserStore';
import {ICardDetails} from '../../interfaces/payment';

type OmittedCheckoutSheetProps = Omit<
  Omit<
    Omit<
      Omit<
        Omit<
          Omit<
            Omit<
              Omit<Omit<CheckoutSheetProps, 'toggleNewCard'>, 'onMethodPress'>,
              'usingMethod'
            >,
            'setUseNewCard'
          >,
          'useNewCard'
        >,
        'setAddress'
      >,
      'address'
    >,
    'name'
  >,
  'setName'
>;

type UseCheckoutSheetProps = {
  sheetProps: OmittedCheckoutSheetProps;
};

const useCheckoutSheet = ({sheetProps}: UseCheckoutSheetProps) => {
  const user = useUserStore(state => state.user);
  const {
    setSnapPoints,
    setComponent,
    open: _open,
    close: _close,
  } = useBottomSheet();

  const [usingMethod, setUsingMethod] = useState<ICardDetails | undefined>(
    undefined,
  );
  const [useNewCard, setUseNewCard] = useState(
    user.paymentInfo.paymentMethods.length > 0 ? false : true,
  );
  const [address, setAddress] = useState<IAddress | undefined>(undefined);
  const [name, setName] = useState(`${user.firstName} ${user.lastName}`);

  const toggleUseNewCard = () => setUseNewCard(prev => !prev);

  useEffect(() => {
    setSnapPoints(['75%']);
    setComponent(
      <CheckoutSheet
        {...sheetProps}
        name={name}
        address={address}
        useNewCard={useNewCard}
        usingMethod={usingMethod}
        setName={setName}
        setAddress={setAddress}
        toggleNewCard={toggleUseNewCard}
        onMethodPress={setUsingMethod}
      />,
    );
  }, [
    toString(sheetProps.items),
    toString(sheetProps.end),
    toString(address),
    sheetProps.loading,
    // sheetProps.submitNewCard,
    usingMethod?.paymentMethodId,
    name,
    useNewCard,
  ]);

  const open = () => {
    _open(0);
  };

  const close = () => {
    setUsingMethod(undefined);
    setUseNewCard(user.paymentInfo.paymentMethods.length > 0 ? false : true);
    setAddress(undefined);
    setName(`${user.firstName} ${user.lastName}`);
    _close();
  };

  return {
    usingMethod,
    useNewCard,
    address,
    name,

    open,
    close,
  };
};

export default useCheckoutSheet;
