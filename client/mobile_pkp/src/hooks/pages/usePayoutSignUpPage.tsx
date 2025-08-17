import {useCallback, useEffect, useState} from 'react';
import {useUserStore} from '../../stores/useUserStore';
import {
  ALL_COMPANY_STRUCTURE,
  ALL_GOVERNMENT_STRUCTURE,
  ALL_INDIVIDUAL_COMPANY_STRUCTURE,
  ALL_NON_PROFIT_STRUCTURE,
  PayoutInfoBuisnessType,
  PayoutInfoStructure,
} from '../../interfaces/payout';
import useLoadingError from '../utils/useLoadingError';
import useFetch from '../utils/useFetch';
import {IUser} from '../../interfaces/user';
import {PayoutSignUpScreenProps} from '../../navigation/TypesScreens';
import useErrorSnackBar from '../snackbar/useErrorSnackBar';
import randomName from '@scaleway/random-name';

type UsePayoutSignUpPage = {
  navigation: PayoutSignUpScreenProps['navigation'];
  params?: PayoutSignUpScreenProps['route']['params'];
};

const usePayoutSignUpPage = ({navigation, params}: UsePayoutSignUpPage) => {
  const {user, setUser} = useUserStore();

  const [buisnessType, setBuisnessType] = useState(
    PayoutInfoBuisnessType.Individual,
  );
  const [structure, setStructure] = useState<PayoutInfoStructure | ''>('');

  const [taxId, setTaxId] = useState('');
  const [showTaxId, setShowTaxId] = useState(false);

  const [routingNumber, setRoutingNumber] = useState('');
  const [accountNumber, setAccountNumber] = useState('');

  const [companyName, setCompanyName] = useState('');

  const [hasUrl, setHasUrl] = useState(false);
  const [companyUrl, setCompanyUrl] = useState('');

  const [acceptTos, setAcceptTos] = useState(false);

  const [isTesting, setIsTesting] = useState(false);

  const {loading, setLoading, error, setError, clear} = useLoadingError();
  useErrorSnackBar({error, clear});

  const {post} = useFetch();

  useEffect(() => {
    const structure = getStructureOptions(buisnessType)[0];
    setStructure(
      buisnessType === PayoutInfoBuisnessType.Individual
        ? ''
        : (structure as PayoutInfoStructure),
    );
  }, [buisnessType]);

  useEffect(() => {
    if (!isTesting) return () => {};
    setTaxId(
      buisnessType === PayoutInfoBuisnessType.Individual ||
        ALL_INDIVIDUAL_COMPANY_STRUCTURE.includes(structure)
        ? '0000'
        : '000000000',
    );
    setShowTaxId(false);
  }, [structure, isTesting]);

  const test_createFakeData = () => {
    setRoutingNumber('110000000');
    setAccountNumber('000123456789');
    setCompanyName(randomName());
    setTaxId(
      buisnessType === PayoutInfoBuisnessType.Individual ||
        ALL_INDIVIDUAL_COMPANY_STRUCTURE.includes(structure)
        ? '0000'
        : '000000000',
    );

    setIsTesting(true);
  };

  const clearState = () => {
    setBuisnessType(PayoutInfoBuisnessType.Individual);
    setStructure('');
    setRoutingNumber('');
    setAccountNumber('');
    setCompanyName('');
    setTaxId('');
    setAcceptTos(false);
    setHasUrl(false);
    setCompanyUrl('');

    setIsTesting(false);
  };

  const toggleHasUrl = () => setHasUrl(prev => !prev);

  const toggleShowTaxId = () => setShowTaxId(prev => !prev);

  const getStructureOptions = useCallback(
    (buisType: PayoutInfoBuisnessType) => {
      switch (buisType) {
        case PayoutInfoBuisnessType.Company:
          return ALL_INDIVIDUAL_COMPANY_STRUCTURE.concat(ALL_COMPANY_STRUCTURE);
        case PayoutInfoBuisnessType.Government:
          return ALL_GOVERNMENT_STRUCTURE;
        case PayoutInfoBuisnessType.NonProfit:
          return ALL_NON_PROFIT_STRUCTURE;
        default:
          return [];
      }
    },
    [],
  );

  const isValid = () => {
    if (!acceptTos)
      return setError(
        `Account cannot be fully set up without accepting the terms of service`,
      );

    if (taxId.length === 0)
      return setError(
        `Missing ${
          buisnessType === PayoutInfoBuisnessType.Individual
            ? 'last four of ssn'
            : 'company EIN'
        }`,
      );

    if (
      buisnessType === PayoutInfoBuisnessType.Individual &&
      taxId.length !== 4
    )
      return setError(`Please use only the last four of your ssn`);
    if (
      buisnessType !== PayoutInfoBuisnessType.Individual &&
      !ALL_INDIVIDUAL_COMPANY_STRUCTURE.includes(structure) &&
      taxId.length !== 9
    )
      return setError(`Please enter a valid EIN`);

    if (
      buisnessType !== PayoutInfoBuisnessType.Individual &&
      structure.length === 0
    )
      return setError(`Missing buisness structure`);

    if (
      buisnessType !== PayoutInfoBuisnessType.Individual &&
      companyName.length === 0
    )
      return setError(`Missing company name`);

    if (routingNumber.length === 0)
      return setError(`Missing bank routing number`);

    if (accountNumber.length === 0)
      return setError(`Missing bank account number`);

    return true;
  };

  const submit = async () => {
    if (!isValid()) return;

    setLoading(true);

    const data = {
      userId: user.userId,

      taxId,
      buisnessType,
      structure:
        buisnessType !== PayoutInfoBuisnessType.Individual
          ? structure
          : undefined,

      companyName:
        buisnessType !== PayoutInfoBuisnessType.Individual
          ? companyName
          : undefined,
      companyUrl: hasUrl ? companyUrl : undefined,

      routingNumber,
      accountNumber,
    };

    const res = await post<{user: IUser}>(`/user/payouts/signup`, data);

    setLoading(false);

    if (res.err || !res.data)
      return setError(res.err ?? `Internal service error`);

    setUser(res.data.user);

    if (params?.fromNotification) navigation.goBack();
    else navigation.replace('PayoutFunds');
  };

  return {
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
    toggleTos: () => setAcceptTos(prev => !prev),

    loading,

    getStructureOptions,

    submit,

    isTesting,
    setIsTesting,
    test_createFakeData,
    clearState,
  };
};

export default usePayoutSignUpPage;
