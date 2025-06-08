import React, {useCallback, useEffect, useState} from 'react';
import {useUserStore} from '../../stores/useUserStore';
import {useForm, useWatch} from 'react-hook-form';
import {useLoading} from '../utils/useLoading';
import {useFormError} from '../utils/useFormError';
import useErrorSnackBar from '../snackbar/useErrorSnackBar';
import toString, {capitalize} from '../../utils/toString';
import useFocusInputs from '../utils/useFocusInputs';
import useSocket from '../utils/useSocket';
import {IUser} from '../../interfaces/user';
import useSuccessSnackBar from '../snackbar/useSuccessSnackBar';
import useFetch from '../utils/useFetch';
import {
  ALL_COMPANY_STRUCTURE,
  ALL_GOVERNMENT_STRUCTURE,
  ALL_INDIVIDUAL_COMPANY_STRUCTURE,
  ALL_NON_PROFIT_STRUCTURE,
  PayoutInfoBuisnessType,
  PayoutInfoStructure,
} from '../../interfaces/payout';
import useTimeoutEffect from '../utils/useTimeoutEffect';
import Log from '../../utils/log';

type AccountInfoFormData = {
  userName: string;
  firstName: string;
  lastName: string;
  phone: string;
};

const useAccountInfo = () => {
  const successMsg = useSuccessSnackBar();
  const {user, setUser} = useUserStore();

  const [hasChanged, setHasChanged] = useState(false);

  const [routingNumber, setRoutingNumber] = useState(
    user.bankAccount.routingNumber,
  );
  const [accountNumber, setAccountNumber] = useState(
    '********' + user.bankAccount.last4,
  );

  const isIndividualPayout =
    user.payoutInfo.buisnessType === PayoutInfoBuisnessType.Individual;

  const [showTaxId, setShowTaxId] = useState(false);
  const [taxId, setTaxId] = useState(user.payoutInfo.taxId);
  const [buisnessType, setBuisnessType] = useState<PayoutInfoBuisnessType>(
    user.payoutInfo.buisnessType,
  );
  const [structure, setStructure] = useState<PayoutInfoStructure | ''>(
    user.payoutInfo.structure,
  );
  const [companyName, setCompanyName] = useState(user.payoutInfo.companyName);
  const [hasUrl, setHasUrl] = useState(user.payoutInfo.hasUrl);
  const [companyUrl, setCompanyUrl] = useState(user.payoutInfo.companyUrl);

  const {setInputRef, blurAll, onNext} = useFocusInputs({
    inputs: ['userName', 'firstName', 'lastName', 'phone'],
  });

  const {
    control,
    handleSubmit,
    formState: {errors, submitCount},
    clearErrors,
  } = useForm<AccountInfoFormData>({
    defaultValues: {
      userName: user.userName,
      firstName: user.firstName,
      lastName: user.lastName,
      phone: user.phone,
    },
  });
  const watching = useWatch({control});
  const {loading, startLoad, endLoad} = useLoading();
  const {clearError, error, setError} = useFormError({
    errors,
    submitCount,
    clearErrors,
  });
  useErrorSnackBar({error, clear: clearError});

  const {post} = useFetch();

  useEffect(() => {
    formChange();
  }, [
    toString(watching),
    toString(user),
    routingNumber,
    accountNumber,
    taxId,
    buisnessType,
    structure,
    companyName,
    companyUrl,
  ]);

  // Handle structure changes
  useEffect(() => {
    if (buisnessType === PayoutInfoBuisnessType.Individual) {
      setStructure('');
      return;
    }

    if (buisnessType === user.payoutInfo.buisnessType) {
      setStructure(user.payoutInfo.structure);
    } else {
      setStructure(getStructureOptions(buisnessType)[0] as PayoutInfoStructure);
    }
  }, [buisnessType]);

  // Handle auto set ssn/ein
  useTimeoutEffect(
    () => {
      let userHasSSNSet =
        user.payoutInfo.buisnessType === PayoutInfoBuisnessType.Individual ||
        (user.payoutInfo.buisnessType === PayoutInfoBuisnessType.Company &&
          ALL_INDIVIDUAL_COMPANY_STRUCTURE.includes(user.payoutInfo.structure));
      let userHasEINSet = !userHasSSNSet;
      let stateNeedsSSN =
        buisnessType === PayoutInfoBuisnessType.Individual ||
        (buisnessType === PayoutInfoBuisnessType.Company &&
          ALL_INDIVIDUAL_COMPANY_STRUCTURE.includes(structure));
      let stateNeedsEIN = !stateNeedsSSN;

      if (
        (stateNeedsSSN && userHasSSNSet) ||
        (stateNeedsEIN && userHasEINSet)
      ) {
        setTaxId(user.payoutInfo.taxId);
        return;
      }

      setTaxId(stateNeedsSSN ? '0000' : '000000000');
    },
    [buisnessType, structure],
    50,
  );

  const companyDataChanged = () => {
    if (taxId !== user.payoutInfo.taxId) return true;
    if (buisnessType !== user.payoutInfo.buisnessType) return true;
    if (structure !== user.payoutInfo.structure) return true;
    if (companyName !== user.payoutInfo.companyName) return true;
    if (companyUrl !== user.payoutInfo.companyUrl) return true;
    return false;
  };

  const formChange = () => {
    if (watching.firstName !== user.firstName) return setHasChanged(true);
    if (watching.lastName !== user.lastName) return setHasChanged(true);
    if (watching.userName !== user.userName) return setHasChanged(true);
    if (watching.phone !== user.phone) return setHasChanged(true);

    if (user.bankAccount.isValid) {
      if (routingNumber !== user.bankAccount.routingNumber)
        return setHasChanged(true);
      if (
        !accountNumber.includes('*') ||
        (accountNumber.length > 4 &&
          accountNumber.slice(accountNumber.length - 4) !==
            user.bankAccount.last4)
      )
        return setHasChanged(true);
    }

    if (user.payoutInfo.isValid) {
      const val = companyDataChanged();
      setHasChanged(val);
      if (val) return;
    }

    if (hasChanged === false) return;
    return setHasChanged(false);
  };

  const isBankValid = () => {
    if (!user.bankAccount.isValid) return true;

    if (routingNumber.length === 0)
      return setError(`Missing bank account routing number`);
    if (accountNumber.length === 0)
      return setError(`Missing bank account number`);

    return true;
  };

  const isCompanyInfoValid = () => {
    if (!user.payoutInfo.isValid) return true;

    if (taxId.length === 0)
      return setError(
        `Missing ${
          buisnessType === PayoutInfoBuisnessType.Individual
            ? 'last four of ssn'
            : 'ein'
        }`,
      );

    if (buisnessType.length === 0) return setError(`Missing buisness type`);

    if (buisnessType !== PayoutInfoBuisnessType.Individual) {
      if (structure.length === 0) return setError(`Missing company structure`);

      if (companyName.length === 0) return setError(`Missing company name`);

      if (hasUrl && companyUrl.length === 0)
        return setError(`Missing company url`);
    }

    return true;
  };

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

  const submit = handleSubmit(async formData => {
    let data: any = {
      userId: user.userId,
      ...formData,
    };

    if (!isBankValid()) return;
    if (!isCompanyInfoValid()) return;

    if (
      routingNumber !== user.bankAccount.routingNumber ||
      !accountNumber.includes('*')
    ) {
      data.bankAccount = {
        routingNumber,
        accountNumber,
      };
    }

    if (user.payoutInfo.isValid && companyDataChanged()) {
      data.companyData = {
        taxId,
        buisnessType,
        structure,
        companyName,
        companyUrl,
      };
    }

    startLoad();

    const res = await post<{user: IUser}>(`/user/info`, data);

    endLoad();
    if (res.err || !res.data)
      return setError(res.err ?? 'Internal Service Error');

    setUser(res.data.user);
    successMsg(`Information updated`, 750);

    if (res.data.user.bankAccount.isValid) {
      setAccountNumber(`********${res.data.user.bankAccount.last4}`);
    }
  });

  const formatStripeEnums = useCallback((str: string) => {
    let stripped = str.replace(/_/g, ' ');
    stripped = stripped;
    return capitalize(stripped).replace('Llc', 'LLC');
  }, []);

  return {
    user,
    control,
    loading,
    isEdited: hasChanged,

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
    toggleHasUrl: () => setHasUrl(prev => !prev),
    companyUrl,
    setCompanyUrl,
    getStructureOptions,

    submit,

    setInputRef,
    blurAll,
    onNext,

    formatStripeEnums,
  };
};

export default useAccountInfo;
