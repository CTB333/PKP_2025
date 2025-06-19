import React from 'react';
import PageScroll from '../../components/PageScroll';
import {AccountInfoScreenProps} from '../../navigation/TypesScreens';
import useAccountInfo from '../../hooks/pages/useAccountInfo';
import FormInput from '../../components/inputs/FormInput';
import Spacing from '../../components/Spacing';
import useHeader from '../../hooks/components/useHeader';
import {View} from 'react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import useKeyboardShown from '../../hooks/utils/useKeyboardShown';
import FormHeader from '../../components/FormHeader';
import Input from '../../components/inputs/Input';
import {PageNames} from '../../navigation/PageNames';
import Button from '../../components/buttons/Button';
import {
  ALL_INDIVIDUAL_COMPANY_STRUCTURE,
  ALL_PAYOUT_INFO_BUISNESS_TYPES,
  PayoutInfoBuisnessType,
  PayoutInfoStructure,
} from '../../interfaces/payout';
import Select from '../../components/inputs/Select';
import Switch from '../../components/inputs/Switch';
import {capitalize} from '../../utils/toString';

const AccountInfoPage = ({navigation, route}: AccountInfoScreenProps) => {
  useHeader({
    pageName: PageNames.AccountInfo,
    leftIcons: [{icon: 'arrow-left', onPress: () => navigation.goBack()}],
    rightIcons: [],
    title: 'My Account',
  });
  const {left, right, bottom} = useSafeAreaInsets();

  const {
    user,
    control,
    loading,
    isEdited,

    routingNumber,
    accountNumber,
    setAccountNumber,
    setRoutingNumber,

    showTaxId,
    setShowTaxId,
    taxId,
    setTaxId,
    buisnessType,
    setBuisnessType,
    structure,
    setStructure,
    companyName,
    setCompanyName,
    hasUrl,
    toggleHasUrl,
    companyUrl,
    setCompanyUrl,
    getStructureOptions,

    submit,

    setInputRef,
    blurAll,
    onNext,

    formatStripeEnums,
  } = useAccountInfo();

  const keyboardOpen = useKeyboardShown();

  return (
    <PageScroll
      outside={
        <View
          style={[
            {
              paddingLeft: left + 20,
              paddingRight: right + 20,
              paddingBottom: bottom + 20,
            },
          ]}>
          <Button
            text="Update"
            disabled={!isEdited || loading}
            disabledStyle
            loading={loading}
            onPress={submit}
          />
          {keyboardOpen && <Spacing vertical={20} />}
        </View>
      }>
      {/* Default Account Info */}
      <>
        <FormInput
          inputRef={setInputRef('userName')}
          onKeyPress={onNext('firstName')}
          control={control}
          name="userName"
          placeHolder="Username"
        />
        <Spacing vertical={10} />
        <FormInput
          inputRef={setInputRef('firstName')}
          onKeyPress={onNext('lastName')}
          control={control}
          name="firstName"
          placeHolder="First Name"
        />
        <Spacing vertical={10} />
        <FormInput
          inputRef={setInputRef('lastName')}
          onKeyPress={onNext('phone')}
          control={control}
          name="lastName"
          placeHolder="Last Name"
        />
        <Spacing vertical={10} />
        <FormInput
          inputRef={setInputRef('phone')}
          returnKeyType="done"
          onKeyPress={blurAll}
          control={control}
          name="phone"
          placeHolder="Phone Number"
        />
      </>

      {user.bankAccount.isValid && (
        <>
          <Spacing vertical={20} />
          <FormHeader title="Bank Account Info" />
          <Input
            disabled
            value={user.bankAccount.name}
            setValue={() => {}}
            placeHolder="Bank Name"
          />
          <Spacing vertical={10} />
          <Input
            value={routingNumber}
            setValue={v =>
              v === routingNumber.slice(0, routingNumber.length - 1)
                ? setRoutingNumber('')
                : setRoutingNumber(v)
            }
            placeHolder="Routing Number"
          />
          <Spacing vertical={10} />
          <Input
            value={accountNumber}
            setValue={v =>
              v === accountNumber.slice(0, accountNumber.length - 1)
                ? setAccountNumber('')
                : setAccountNumber(v)
            }
            placeHolder="Account Number"
          />
        </>
      )}

      {user.payoutInfo.isValid && (
        <>
          <Spacing vertical={20} />
          <FormHeader title="Buisness Info" />

          <>
            <Input
              placeHolder={
                buisnessType === PayoutInfoBuisnessType.Individual ||
                ALL_INDIVIDUAL_COMPANY_STRUCTURE.includes(structure)
                  ? 'Last four of ssn'
                  : 'Organization EIN'
              }
              value={taxId}
              setValue={setTaxId}
              secure
            />
            <Spacing vertical={10} />
          </>

          <>
            <Select
              data={ALL_PAYOUT_INFO_BUISNESS_TYPES.filter(type =>
                user.payoutInfo.buisnessType ===
                PayoutInfoBuisnessType.Government
                  ? true
                  : type !== PayoutInfoBuisnessType.Government,
              ) // Filter government option out if users original buisness type is not government
                .filter(type =>
                  user.payoutInfo.buisnessType ===
                  PayoutInfoBuisnessType.Individual
                    ? true
                    : type !== PayoutInfoBuisnessType.Individual,
                ) // Filter individual option out if users original buisness type is not Indivdual
                .map(type => ({
                  label: formatStripeEnums(type),
                  value: type,
                }))}
              label="Operating as/for a"
              value={formatStripeEnums(buisnessType)}
              setValue={v => setBuisnessType(v as PayoutInfoBuisnessType)}
            />
            <Spacing vertical={10} />
          </>

          {buisnessType !== PayoutInfoBuisnessType.Individual && (
            <>
              <Select
                data={getStructureOptions(buisnessType).map(type =>
                  type.length === 0
                    ? {label: 'None', value: type}
                    : {
                        label: formatStripeEnums(type),
                        value: type,
                      },
                )}
                label="Orginzation structure"
                value={formatStripeEnums(structure)}
                setValue={v => setStructure(v as PayoutInfoStructure | '')}
              />
              <Spacing vertical={10} />
            </>
          )}

          {buisnessType !== PayoutInfoBuisnessType.Individual && (
            <>
              <Input
                placeHolder={'Organization name'}
                value={companyName}
                setValue={setCompanyName}
              />
              <Spacing vertical={10} />
            </>
          )}

          {buisnessType !== PayoutInfoBuisnessType.Individual && (
            <>
              <Switch
                active={hasUrl}
                onChange={toggleHasUrl}
                label="Organization has a website"
              />
              <Spacing vertical={10} />
            </>
          )}

          {buisnessType !== PayoutInfoBuisnessType.Individual && hasUrl && (
            <>
              <Input
                placeHolder={'Organization website'}
                value={companyUrl}
                setValue={setCompanyUrl}
              />
              <Spacing vertical={10} />
            </>
          )}

          <Spacing vertical={150} />
        </>
      )}
      <Spacing vertical={10} />
    </PageScroll>
  );
};

export default AccountInfoPage;
