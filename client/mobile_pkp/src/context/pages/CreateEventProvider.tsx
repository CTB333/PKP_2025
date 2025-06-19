import React, {
  createContext,
  PropsWithChildren,
  useContext,
  useState,
} from 'react';
import useErrorSnackBar from '../../hooks/snackbar/useErrorSnackBar';
import useLoadingError from '../../hooks/utils/useLoadingError';
import {IAddress} from '../../interfaces/address';
import {ICreateDate} from '../../interfaces/dates';
import {CreateEventScreenProps} from '../../navigation/TypesScreens';
import CreateEvent from '../../pages/HomeFlow/CreateEvent';
import {useFormError} from '../../hooks/utils/useFormError';
import {
  Control,
  useForm,
  UseFormHandleSubmit,
  UseFormSetValue,
} from 'react-hook-form';
import {useFormErrorSnackBar} from '../../hooks/snackbar/useFormErrorSnackBar';

type SetFunction<T> = React.Dispatch<React.SetStateAction<T>>;

export type CreateEventFormData = {
  title: string;
  desc: string;
  vendorDesc: string;
  vendorCharge: string;
  vendorDepositCharge: string;
};

type CreateEventContextState = CreateEventFormData & {
  vendorsMustPay: boolean;
  vendorsMustPayDeposit: boolean;
  vendorAppOpenUntilCustom: boolean;
  vendorAppOpenUntil: number;
  renderDates: number;
  dates: ICreateDate[];
  vendorCategories: string[];
  address?: IAddress;
  loading: boolean;

  control: Control<CreateEventFormData, any, CreateEventFormData>;
  error: string;
};

type CreateEventContext = CreateEventContextState & {
  setVendorsMustPay: SetFunction<boolean>;
  setVendorsMustPayDeposit: SetFunction<boolean>;
  setVendorAppOpenUntilCustom: SetFunction<boolean>;
  setVendorAppOpenUntil: SetFunction<number>;
  setRenderDates: SetFunction<number>;
  setDates: SetFunction<ICreateDate[]>;
  setVendorCategories: SetFunction<string[]>;
  setAddress: SetFunction<IAddress | undefined>;
  setLoading: SetFunction<boolean>;

  handleSubmit: UseFormHandleSubmit<CreateEventFormData, CreateEventFormData>;
  setValue: UseFormSetValue<CreateEventFormData>;
  setError: (v: string) => boolean;
};

const Context = createContext<CreateEventContext>({
  vendorsMustPay: false,
  vendorsMustPayDeposit: false,
  vendorAppOpenUntilCustom: false,
  vendorAppOpenUntil: 0,
  renderDates: 0,
  dates: [],
  vendorCategories: [],
  address: undefined,
  loading: false,

  title: '',
  desc: '',
  vendorCharge: '',
  vendorDepositCharge: '',
  vendorDesc: '',

  control: {} as Control<CreateEventFormData, any, CreateEventFormData>,
  error: '',

  setVendorsMustPay: () => {},
  setVendorsMustPayDeposit: () => {},
  setVendorAppOpenUntilCustom: () => {},
  setVendorAppOpenUntil: () => {},
  setRenderDates: () => {},
  setDates: () => {},
  setVendorCategories: () => {},
  setAddress: () => {},
  setLoading: () => {},

  handleSubmit: (() => {}) as unknown as UseFormHandleSubmit<
    CreateEventFormData,
    CreateEventFormData
  >,
  setValue: (() => {}) as UseFormSetValue<CreateEventFormData>,
  setError: () => false,
});

export const useCreateEventContext = () => useContext(Context);

export const CreateEventProvider = ({
  navigation,
  route,
}: CreateEventScreenProps) => {
  const [vendorsMustPay, setVendorsMustPay] = useState(true);
  const [vendorsMustPayDeposit, setVendorsMustPayDeposit] = useState(false);
  const [vendorAppOpenUntilCustom, setVendorAppOpenUntilCustom] =
    useState(false);

  const [vendorAppOpenUntil, setVendorAppOpenUntil] = useState(
    new Date().getTime(),
  );

  const [renderDates, setRenderDates] = useState(1);
  const [dates, setDates] = useState<ICreateDate[]>([]);

  const [vendorCategories, setVendorCategories] = useState<string[]>([]);

  const [address, setAddress] = useState<IAddress | undefined>(undefined);

  const {error, setError, loading, setLoading} = useLoadingError();
  useErrorSnackBar({error, clear: () => setError(``)});

  const {
    control,
    formState: {errors, submitCount},
    handleSubmit,
    setValue,
    clearErrors,
    watch,
  } = useForm<CreateEventFormData>({
    defaultValues: {
      title: '',
      desc: '',
      vendorDesc: '',
      vendorCharge: '0',
      vendorDepositCharge: '0',
    },
  });
  useFormErrorSnackBar({
    errors,
    submitCount,
    clearErrors,
  });

  const {title, desc, vendorCharge, vendorDepositCharge, vendorDesc} = watch();

  return (
    <Context.Provider
      value={{
        vendorsMustPay,
        vendorsMustPayDeposit,
        vendorAppOpenUntilCustom,
        vendorAppOpenUntil,
        renderDates,
        dates,
        vendorCategories,
        address,
        loading,

        control,
        error,

        title,
        desc,
        vendorCharge,
        vendorDepositCharge,
        vendorDesc,

        setVendorsMustPay,
        setVendorsMustPayDeposit,
        setVendorAppOpenUntilCustom,
        setVendorAppOpenUntil,
        setRenderDates,
        setDates,
        setVendorCategories,
        setAddress,
        setLoading,

        handleSubmit,
        setValue,
        setError,
      }}>
      <CreateEvent navigation={navigation} route={route} />
    </Context.Provider>
  );
};
