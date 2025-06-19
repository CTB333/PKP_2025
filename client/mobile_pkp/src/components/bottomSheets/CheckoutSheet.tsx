import React from 'react';
import {Pressable, ScrollView, View} from 'react-native';
import STYLES from '../../styles';
import CheckoutItem, {CheckoutItemProps} from '../CheckoutItem';
import {Checkbox, Divider, Text, useTheme} from 'react-native-paper';
import Spacing from '../Spacing';
import {ModalHeader} from '../modals/ModalHeader';
import {useUserStore} from '../../stores/useUserStore';
import PaymentMethodCard from '../cards/PaymentMethodCard';
import {ICardDetails} from '../../interfaces/payment';
import {IAddress} from '../../interfaces/address';
import Input from '../inputs/Input';
import AutoCompleteAddress from '../inputs/AutoCompleteAddress';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import Button, {ButtonType} from '../buttons/Button';
import CONSTANTS from '../../constants/Constants';
import CheckboxInput from '../inputs/CheckboxInput';

export type CheckoutSheetState = {
  useNewCard: boolean;
  toggleNewCard: () => void;
  name: string;
  setName: (val: string) => void;
  address?: IAddress;
  setAddress: (add?: IAddress) => void;
  usingMethod?: ICardDetails;
  onMethodPress: (method: ICardDetails) => void;

  loading: boolean;
  submitNewCard: () => void;
  submitMethod: () => void;
};

export type CheckoutSheetProps = CheckoutSheetState & {
  items: CheckoutItemProps[];
  end?: CheckoutItemProps;
};

const CheckoutSheet = ({
  items,
  end,
  useNewCard,
  name,
  address,
  usingMethod,
  loading,

  setAddress,
  setName,
  toggleNewCard,

  onMethodPress,
  submitNewCard,
  submitMethod,
}: CheckoutSheetProps) => {
  const theme = useTheme();
  const user = useUserStore(state => state.user);
  const {bottom} = useSafeAreaInsets();
  return (
    <View style={[STYLES.flex1, {paddingBottom: bottom + 20}]}>
      <ScrollView style={[STYLES.flex1, {padding: 20}]}>
        {items.map(item => (
          <View key={item.title}>
            <CheckoutItem {...item} />
            <Spacing vertical={10} />
          </View>
        ))}

        {end && <Divider />}
        {end && <Spacing vertical={10} />}
        {end && <CheckoutItem {...end} />}
        <Spacing vertical={20} />

        <ModalHeader title="Payment Method" />
        <Divider />
        <Spacing vertical={15} />

        <CheckboxInput
          checked={useNewCard}
          onPress={toggleNewCard}
          label="Pay with a new card"
        />

        <Spacing vertical={useNewCard ? 10 : 15} />

        {useNewCard ? (
          <View>
            <Input
              placeHolder="Card Holder Name"
              value={name}
              setValue={setName}
            />
            <Spacing vertical={10} />
            <AutoCompleteAddress
              label="Billing Address"
              value={address}
              setValue={setAddress}
            />
          </View>
        ) : (
          user.paymentInfo.paymentMethods.map(method => {
            return (
              <View key={method.paymentMethodId}>
                <PaymentMethodCard
                  method={method}
                  isActive={
                    usingMethod?.paymentMethodId === method.paymentMethodId
                  }
                  onPress={() => onMethodPress(method)}
                />
                <Spacing vertical={15} />
              </View>
            );
          })
        )}
      </ScrollView>
      <View style={[{paddingHorizontal: 20}]}>
        <Button
          type={ButtonType.Primary}
          text={useNewCard ? 'Enter Card Info' : 'Confirm Payment'}
          disabled={loading}
          loading={loading}
          onPress={useNewCard ? submitNewCard : submitMethod}
        />
      </View>
    </View>
  );
};

export default CheckoutSheet;
