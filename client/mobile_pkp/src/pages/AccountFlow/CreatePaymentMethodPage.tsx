import React from 'react';
import Page from '../../components/Page';
import {CreatePaymentMethodScreenProps} from '../../navigation/TypesScreens';
import useHeader from '../../hooks/components/useHeader';
import CreditCardInput from '../../components/inputs/CreditCardInput';
import useCreatePaymentMethod from '../../hooks/pages/useCreatePaymentMethod';
import Spacing from '../../components/Spacing';
import FormInput from '../../components/inputs/FormInput';
import {View} from 'react-native';
import AutoCompleteAddress from '../../components/inputs/AutoCompleteAddress';
import PageLoading from '../../components/PageLoading';
import {PageNames} from '../../navigation/PageNames';
import Switch from '../../components/inputs/Switch';
import Button from '../../components/buttons/Button';

const CreatePaymentMethodPage = ({
  navigation,
}: CreatePaymentMethodScreenProps) => {
  useHeader({
    pageName: PageNames.CreatePaymentMethod,
    leftIcons: [
      {
        icon: 'arrow-left',
        onPress: () => navigation.navigate('PaymentMethods'),
      },
    ],
    title: `Add Payment Method`,
    deps: [],
  });

  const {
    clientSecret,
    control,
    address,
    isDefault,
    loading,

    toggleDefault,
    setAddress,
    setCardDetails,
    submit,
  } = useCreatePaymentMethod({
    goBack: () => navigation.navigate('PaymentMethods'),
  });

  if (!clientSecret) return <PageLoading />;
  return (
    <Page>
      <FormInput control={control} name="cardName" placeHolder="Card Name" />
      <Spacing vertical={10} />
      <CreditCardInput setCardDetails={setCardDetails} />
      <Spacing vertical={10} />
      <FormInput
        control={control}
        name="cardHolderName"
        placeHolder="Card Holder Name"
      />
      <Spacing vertical={10} />
      <AutoCompleteAddress
        label="Billing Address"
        setValue={setAddress}
        value={address}
      />
      <Spacing vertical={15} />
      <Switch
        label="Set card as default"
        active={isDefault}
        onChange={toggleDefault}
      />
      <View style={[{flex: 1}]} />
      <Button
        text="Save Card"
        disabled={loading}
        onPress={submit}
        loading={loading}
      />
    </Page>
  );
};

export default CreatePaymentMethodPage;
