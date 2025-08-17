import React from 'react';
import PageScroll from '../../components/PageScroll';
import useHeader from '../../hooks/components/useHeader';
import {PayoutSignUpScreenProps} from '../../navigation/TypesScreens';
import usePayoutSignUpPage from '../../hooks/pages/usePayoutSignUpPage';
import Select from '../../components/inputs/Select';
import {
  ALL_INDIVIDUAL_COMPANY_STRUCTURE,
  ALL_PAYOUT_INFO_BUISNESS_TYPES,
  PayoutInfoBuisnessType,
  PayoutInfoStructure,
} from '../../interfaces/payout';
import Spacing from '../../components/Spacing';
import Input from '../../components/inputs/Input';
import Switch from '../../components/inputs/Switch';
import {Text, TextInput, useTheme} from 'react-native-paper';
import PageScrollFAB from '../../components/buttons/PageScrollFAB';
import {PageNames} from '../../navigation/PageNames';
import CheckboxInput from '../../components/inputs/CheckboxInput';
import {View} from 'react-native';
import STYLES from '../../styles';

const PayoutSignUpPage = ({navigation, route}: PayoutSignUpScreenProps) => {
  const theme = useTheme();

  const {
    buisnessType,
    setBuisnessType,
    structure,
    setStructure,
    taxId,
    setTaxId,
    showTaxId,
    toggleShowTaxId,
    companyName,
    setCompanyName,
    hasUrl,
    toggleHasUrl,
    companyUrl,
    setCompanyUrl,
    routingNumber,
    setRoutingNumber,
    accountNumber,
    setAccountNumber,
    acceptTos,
    toggleTos,

    loading,

    getStructureOptions,

    submit,

    isTesting,
    setIsTesting,
    test_createFakeData,
    clearState,
  } = usePayoutSignUpPage({navigation, params: route.params});

  useHeader({
    pageName: PageNames.PayoutSignUp,
    title: 'Sign Up for Payouts',
    leftIcons: [
      {
        icon: 'arrow-left',
        onPress: () => navigation.goBack(),
      },
    ],
    rightIcons: [
      {
        icon: 'test-tube',
        onPress: () => (isTesting ? clearState() : test_createFakeData()),
      },
    ],
    deps: [isTesting],
  });

  const toTOS = () => navigation.navigate(`TOS`);

  return (
    <PageScroll
      outside={
        <PageScrollFAB
          icon="send"
          label="Submit"
          loading={loading}
          disabled={loading}
          onPress={submit}
        />
      }>
      {/* Routing Number Id */}
      <>
        <Input
          placeHolder={'Payout bank routing number'}
          value={routingNumber}
          setValue={setRoutingNumber}
          right={<TextInput.Icon icon={'bank'} />}
        />
        <Spacing vertical={10} />
      </>

      {/* Account Number Id */}
      <>
        <Input
          placeHolder={'Payout bank account number'}
          value={accountNumber}
          setValue={setAccountNumber}
          right={<TextInput.Icon icon={'bank'} />}
        />
        <Spacing vertical={10} />
      </>

      {/* Buisness Type */}
      <>
        <Select
          data={ALL_PAYOUT_INFO_BUISNESS_TYPES.map(type => ({
            label: type,
            value: type,
          }))}
          label="Posting as/for a"
          value={buisnessType}
          setValue={v => setBuisnessType(v as PayoutInfoBuisnessType)}
        />
        <Spacing vertical={10} />
      </>

      {/* Buisness Structure */}
      {buisnessType !== PayoutInfoBuisnessType.Individual && (
        <>
          <Select
            data={getStructureOptions(buisnessType).map(type =>
              type.length === 0
                ? {label: 'None', value: type}
                : {
                    label: type,
                    value: type,
                  },
            )}
            label="Orginzation structure"
            value={structure}
            setValue={v => setStructure(v as PayoutInfoStructure | '')}
          />
          <Spacing vertical={10} />
        </>
      )}

      {/* Tax Id */}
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
          keyboardType="numeric"
          secure={!showTaxId}
          right={
            <TextInput.Icon
              onPress={toggleShowTaxId}
              icon={!showTaxId ? 'eye' : 'eye-off'}
            />
          }
        />
        <Spacing vertical={10} />
      </>

      {/* Company Name */}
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

      {/* Has Company Url */}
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

      {/* Company Name */}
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

      <Spacing vertical={10} />

      {/* Accept TOS */}
      <View style={[STYLES.center]}>
        <CheckboxInput
          checked={acceptTos}
          onPress={toggleTos}
          label="I accept Pokopala's terms of service"
        />
        <Spacing vertical={5} />
        <Text variant="bodyMedium">
          View Pokopala's{' '}
          <Text
            onPress={toTOS}
            style={[{color: theme.colors.primary}, STYLES.bold]}
            variant="bodyMedium">
            terms of service
          </Text>
        </Text>
      </View>
    </PageScroll>
  );
};

export default PayoutSignUpPage;
