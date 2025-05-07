import {CardField} from '@stripe/stripe-react-native';
import React, {useCallback} from 'react';
import {View} from 'react-native';
import STYLES from '../../styles';
import {TextInput, useTheme} from 'react-native-paper';
import {ICollectedCardDetails} from '../../interfaces/payment';
import {Details} from '@stripe/stripe-react-native/lib/typescript/src/types/components/CardFieldInput';

type CreditCardInputProps = {
  setCardDetails: (v?: ICollectedCardDetails) => void;
};

const CreditCardInput = ({setCardDetails}: CreditCardInputProps) => {
  const theme = useTheme();

  const onChange = useCallback((details: Details) => {
    if (!details.complete) return;

    setCardDetails({
      brand: details.brand,
      expirationMonth: details.expiryMonth,
      expirationYear: details.expiryYear,
      last4: parseInt(details.last4),
    });
  }, []);

  return (
    <View style={[STYLES.relative]}>
      <TextInput style={[{opacity: 0}]} />
      <CardField
        postalCodeEnabled={false}
        style={[
          {
            borderRadius: theme.roundness,
            width: '100%',
            borderColor: theme.colors.surfaceDisabled,
            borderWidth: 1,
            height: '100%',
            position: 'absolute',
            top: 0,
            left: 0,
            zIndex: 10,
          },
        ]}
        cardStyle={{
          textColor: theme.colors.secondary,
          placeholderColor: theme.colors.surfaceDisabled,
        }}
        onCardChange={onChange}
      />
    </View>
  );
};

export default CreditCardInput;
