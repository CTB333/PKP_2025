import {addDays, addHours, areIntervalsOverlapping} from 'date-fns';
import {IEvent} from '../../interfaces/event';
import {IUser} from '../../interfaces/user';
import toString from '../../utils/toString';
import {ICreateDate} from '../../interfaces/dates';
import useUploadFile from '../api/useUploadFile';
import {IAddress} from '../../interfaces/address';
import {useUserStore} from '../../stores/useUserStore';
import useErrorSnackBar from '../snackbar/useErrorSnackBar';
import useSuccessSnackBar from '../snackbar/useSuccessSnackBar';
import {useForm} from 'react-hook-form';
import {useFormError} from '../utils/useFormError';
import {useCallback, useEffect, useState} from 'react';
import useLoadingError from '../utils/useLoadingError';
import {produce} from 'immer';
import useFetch from '../utils/useFetch';
import {useModalState} from '../utils/useModalState';
import useGetEvent from '../api/useGetEvent';
import {useAssetStore} from '../../stores/useAssetStore';
import AddressUtils from '../../utils/address';
import {paragraph} from 'txtgen';
import randomName from '@scaleway/random-name';
import NumberUtils from '../../utils/number';
import {AllServiceTypes} from '../../interfaces/serviceTypes';
import Log from '../../utils/log';

type CreateEventData = {
  title: string;
  desc: string;
  vendorDesc: string;
  vendorCharge: string;
  vendorDepositCharge: string;
};

type UseCreateEvent = {
  eventId?: string;
  navigate: (eventId: string) => void;
};

const useCreateEvent = ({eventId, navigate}: UseCreateEvent) => {
  const {user: _user, setUser} = useUserStore();

  const successMsg = useSuccessSnackBar();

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

  const {post} = useFetch();

  const {upload} = useUploadFile();
  useErrorSnackBar({error, clear: () => setError(``)});

  const {
    asset,
    cropAsset,
    setUploadedAsset,
    setUploadedAssetCrop,
    clearAll: clearAllAssets,
  } = useAssetStore();

  const {
    control,
    formState: {errors, submitCount},
    handleSubmit,
    setValue,
    clearErrors,
    watch,
  } = useForm<CreateEventData>({
    defaultValues: {
      title: '',
      desc: '',
      vendorDesc: '',
      vendorCharge: '0',
      vendorDepositCharge: '0',
    },
  });
  const {error: formError, clear} = useFormError({
    errors,
    submitCount,
    clearErrors,
  });
  useErrorSnackBar({error: formError, clear});

  const {
    isModalOpen: showPaidEventWarning,
    openModal: openPaidEventWarning,
    closeModal: closePaidEventWarning,
  } = useModalState();

  const {
    isModalOpen: showEditEventWarning,
    openModal: openEditEventWarning,
    closeModal: closeEditEventWarning,
  } = useModalState();

  const {
    isModalOpen: showPayoutSignUpModal,
    openModal: openPayoutSignUpModal,
    closeModal: closePayoutSignUpModal,
  } = useModalState();

  const {event} = useGetEvent({eventId, fireOnNavigate: true});

  const {title, desc, vendorCharge, vendorDepositCharge, vendorDesc} = watch();

  useEffect(() => {
    if (!eventId) return;
    init();
  }, [event?.eventId]);

  useEffect(() => {
    if (vendorAppOpenUntilCustom || dates.length === 0) return;
    setVendorAppOpenUntil(dates[dates.length - 1].end);
  }, [toString(dates)]);

  const createTestData = (
    datesType: 'random' | 'quick' | 'long' | 'medium',
  ) => {
    setValue('title', randomName());
    setValue('desc', paragraph());
    setValue('vendorDesc', paragraph());

    setValue('vendorCharge', NumberUtils.randomNumber(150, 50).toString());
    setValue(
      'vendorDepositCharge',
      NumberUtils.randomNumber(75, 25).toString(),
    );

    setVendorsMustPayDeposit(true);

    const categories: string[] = [];
    while (categories.length < NumberUtils.randomNumber(5, 1)) {
      const index = NumberUtils.randomNumber(AllServiceTypes.length - 1);
      if (!categories.includes(AllServiceTypes[index]))
        categories.push(AllServiceTypes[index]);
    }
    setVendorCategories(categories);

    const createRandomDates = () => {
      const createdDates: ICreateDate[] = [];
      while (createdDates.length < NumberUtils.randomNumber(4, 1)) {
        const start = addDays(new Date(), NumberUtils.randomNumber(31, 3));
        const end = addHours(start, 5);

        start.setMinutes(start.getMinutes(), 0, 0);
        end.setMinutes(end.getMinutes(), 0, 0);

        const newDate: ICreateDate = {
          start: start.getTime(),
          end: end.getTime(),
        };
        createdDates.push(newDate);
      }
      setDates(createdDates.sort((a, b) => a.start - b.start));
      setRenderDates(createdDates.length);

      Log.log(`Setting Random Event`);
    };

    const createQuickEvent = () => {
      const start = new Date();
      const end = new Date();

      start.setMinutes(start.getMinutes() + 2 + 3, 0, 0);
      end.setMinutes(end.getMinutes() + 2 + 4, 0, 0);

      setDates([
        {
          start: start.getTime(),
          end: end.getTime(),
        },
      ]);
      setRenderDates(1);

      Log.log(`Setting Quick Event`);
    };

    const createMediumEvent = () => {
      let start = new Date();
      let end = new Date();

      start.setMinutes(start.getMinutes(), 0, 0);
      end.setMinutes(end.getMinutes() + 1, 0, 0);

      start = addDays(start, 1);
      end = addDays(end, 1);

      setDates([
        {
          start: start.getTime(),
          end: end.getTime(),
        },
      ]);
      setRenderDates(1);

      Log.log(`Setting Med Event`);
    };

    const createLongEvent = () => {
      let start = new Date();
      let end = new Date();

      start.setHours(9 + 12, 0, 0, 0);
      end.setHours(11 + 12, 0, 0, 0);

      start = addDays(start, 7);
      end = addDays(end, 7);

      setDates([
        {
          start: start.getTime(),
          end: end.getTime(),
        },
      ]);
      setRenderDates(1);

      Log.log(`Setting Long Event`);
    };

    if (datesType === 'random') createRandomDates();

    if (datesType === 'quick') createQuickEvent();

    if (datesType === 'medium') createMediumEvent();

    if (datesType === 'long') createLongEvent();
  };

  const init = () => {
    if (!event) return;

    setValue('title', event.title);
    setValue('desc', event.desc);
    setValue('vendorDesc', event.vendorDesc);
    setVendorCategories(event.vendorCategories);
    setAddress(event.address);
    setUploadedAsset(event.image);
    setUploadedAssetCrop(event.imageCrop);
    setRenderDates(event.dates.length);
    setDates(event.dates);
  };

  const onDateChange = (eventDate: ICreateDate, index: number) => {
    const oldDates = [...dates];
    if (dates.length - 1 < index) oldDates.push(eventDate);
    else oldDates[index] = eventDate;
    setDates(oldDates);
  };

  const getDateAtIndex = (index: number) => {
    if (dates.length - 1 < index) return undefined;
    return dates[index];
  };

  const changeRenderDates = (add: boolean) => {
    setRenderDates(prev => (add ? prev + 1 : prev - 1));
    if (!add && dates.length !== 1) {
      setDates(prev => prev.slice(0, prev.length - 1));
    }
  };

  // Returns true if address has changed from event address
  const hasEditEventAddressChanged = () => {
    if (!eventId || !event) return false;

    return !AddressUtils.areAddressesTheSame(address, event.address);
  };

  // Returns true if address has been changed
  const hasAddressChanged = () => {
    if (eventId) return hasEditEventAddressChanged();

    if (!address) return false;
    return true;
  };

  // Returns true if input dates are different from event dates
  const hasEditEventDatesChanged = () => {
    if (!event) return false;

    if (dates.length !== event.dates.length) return true;

    for (let date of dates) {
      let eventDate = event.dates.find(
        eventDate => eventDate.dateId === date.dateId,
      );

      if (!eventDate) return true; // Should never be hit

      if (date.end !== eventDate.end) return true;
      if (date.start !== eventDate.start) return true;
    }

    return false;
  };

  // Returns true if any input is different from the current event
  const hasEditEventBeenEdited = () => {
    if (!eventId || !event) return false;

    if (title !== event.title) return true;
    if (desc !== event.desc) return true;
    if (hasEditEventDatesChanged()) return true;
    if (hasAddressChanged()) return true;
    if (asset !== undefined || cropAsset !== undefined) return true;

    if (vendorDesc !== event.vendorDesc) return true;
    if (vendorCategories.length !== event.vendorCategories.length) return true;

    for (let cat of vendorCategories) {
      if (!event.vendorCategories.includes(cat)) return true;
    }

    return false;
  };

  // Returns true if any input has been changed
  const hasCreateEventBeenEdited = () => {
    if (eventId) return false;

    if (title.length !== 0) return true;
    if (desc.length !== 0) return true;
    if (dates.length !== 0) return true;
    if (asset !== undefined) return true;
    if (hasAddressChanged()) return true;

    if (vendorsMustPay && parseFloat(vendorCharge) !== 0) return true;
    if (vendorsMustPayDeposit && parseFloat(vendorDepositCharge) !== 0)
      return true;

    if (vendorCategories.length !== 0) return true;
    if (vendorDesc.length !== 0) return true;

    return false;
  };

  const hasEventBeenEdited = () => {
    if (eventId) return hasEditEventBeenEdited();
    return hasCreateEventBeenEdited();
  };

  const isDatesValid = () => {
    for (let i = 0; i < dates.length; i++) {
      let date = dates[i];

      for (let j = 0; j < dates.length; j++) {
        if (i === j) continue;

        let comparison = dates[j];

        let overlap = areIntervalsOverlapping(date, comparison);

        if (overlap) {
          return setError(`Day ${i + 1} and day ${j + 1} cannot overlap`);
        }
      }

      let oneDayLater = addDays(new Date(date.start), 1);

      if (new Date(date.end).getTime() > oneDayLater.getTime())
        return setError(
          `Day ${i + 1} cannot end more than 24 hours after starting`,
        );
    }

    if (error.length !== 0) setError(``);

    return true;
  };

  const isAddressValid = () => {
    if (!address) return setError(`Missing address`);
    if (address.street.length === 0) return setError(`Missing address street`);
    if (address.postal.length === 0)
      return setError(`Missing address postal code`);
    if (address.city.length === 0) return setError(`Missing address city`);
    if (address.state.length === 0) return setError(`Missing address state`);
    if (address.country.length === 0)
      return setError(`Missing address country`);

    return true;
  };

  const isValid = () => {
    setError(``);
    if (vendorCategories.length > 5)
      return setError(`Cannot choose more than 5 vendor categories`);
    if (!eventId && !asset) return setError(`Missing picture`);
    if (!isDatesValid()) return;
    if (!isAddressValid()) return;
    if (!vendorAppOpenUntilCustom && getLatestDate().end < vendorAppOpenUntil)
      return setError(
        `Vendor applications can not be open later than the latest event day`,
      );
    return true;
  };

  const getEarliestDate = () => {
    const sorted = produce(dates, draft => {
      draft.sort((a, b) => a.start - b.start);
    });

    return sorted[0];
  };

  const getLatestDate = () => {
    const sorted = produce(dates, draft => {
      draft.sort((a, b) => a.start - b.start);
    });

    return sorted[sorted.length - 1];
  };

  const isDateInputDisabled = useCallback(
    (index: number) => {
      // Allow date input to be changed
      if (!eventId || !event) return false;

      const maxEventDateIndex = event.dates.length - 1;

      // Allow date input to be changed
      // This means a date is being added
      if (index > maxEventDateIndex) return false;

      const today = new Date().getTime();
      const eventDate = event.dates[index];

      // Do not allow date input to be changed
      // Events date is past today and should not be allowed to change
      if (today > eventDate.end || today > eventDate.start) return true;

      // Otherwise allow it to be changed
      return false;
    },
    [toString(event?.dates), eventId],
  );

  const toggleVendorAppOpenUntil = () => {
    setVendorAppOpenUntilCustom(prev => !prev);
  };

  const toggleVendorMustPay = () => {
    setVendorsMustPay(prev => {
      if (prev) setVendorsMustPayDeposit(false);
      return !prev;
    });
  };

  const toggleVendorMustPayDeposit = () => {
    setVendorsMustPayDeposit(prev => !prev);
  };

  const submitCreate = handleSubmit(async formData => {
    if (!isValid()) return;

    const uri = await upload(asset!);
    let cropUri: string | undefined;

    if (!uri) return setError(`Could not upload file, please try again later`);

    if (cropAsset) {
      cropUri = await upload(cropAsset);
    }

    const data = {
      ...formData,

      vendorCharge: parseFloat(formData.vendorCharge),
      vendorDepositCharge: parseFloat(formData.vendorDepositCharge),

      userId: _user.userId,
      dates,
      address,
      image: uri,
      imageCrop: cropUri,
      vendorCategories,
      vendorAppOpenUntil,
      vendorsMustPay,
      vendorsMustPayDeposit,
    };

    setLoading(true);

    const res = await post<{event: IEvent; user: IUser}>(`/event/create`, data);

    setLoading(false);
    if (res.err || !res.data)
      return setError(res.err || 'Internal Service Error');

    clearAllAssets();
    successMsg(`Event Posted`);
    setUser(res.data.user);
    navigate(res.data.event.eventId);
  });

  const submitEdit = handleSubmit(async ({title, desc, vendorDesc}) => {
    if (!isValid()) return;
    if (!eventId || !event) return;

    let uri = event.image;
    let cropUri = event.imageCrop;

    if (asset) {
      uri = (await upload(asset)) ?? event.image;
    }

    if (cropAsset) {
      cropUri = await upload(cropAsset);
    }

    const data = {
      title,
      desc,
      vendorDesc,

      userId: _user.userId,
      eventId,

      dates,
      address,
      image: uri,
      imageCrop: cropUri,
      vendorCategories,

      // TODO ask if this should be allowed to be changed
      // vendorAppOpenUntil: vendorAppOpenUntilCustom
      //   ? hoursAhead(6 * -1, new Date(getEarliestDate().start)).getTime()
      //   : vendorAppOpenUntil,
    };

    setLoading(true);

    const res = await post<{event: IEvent}>(`/event/edit`, data);

    setLoading(false);
    if (res.err || !res.data)
      return setError(res.err ?? 'Internal service error');

    clearAllAssets();
    successMsg(`Event saved`);
    navigate(res.data.event.eventId);
  });

  return {
    user: _user,

    control,
    loading,

    vendorCategories,
    address,
    dates,
    renderDates,
    vendorAppOpenUntilCustom,
    vendorAppOpenUntil,
    vendorsMustPay,
    vendorsMustPayDeposit,
    event,
    asset,

    showPaidEventWarning,
    openPaidEventWarning,
    closePaidEventWarning,

    showEditEventWarning,
    openEditEventWarning,
    closeEditEventWarning,

    showPayoutSignUpModal,
    openPayoutSignUpModal,
    closePayoutSignUpModal,

    setVendorAppOpenUntil,
    toggleVendorAppOpenUntil,
    toggleVendorMustPay,
    toggleVendorMustPayDeposit,
    setVendorCategories,
    setAddress,
    onDateChange,
    getDateAtIndex,
    setRenderDates,

    hasEventBeenEdited,
    hasEditEventDatesChanged,
    hasAddressChanged,
    changeRenderDates,
    isDateInputDisabled,

    clearAllAssets,

    submitCreate,
    submitEdit,

    createTestData,
  };
};

export default useCreateEvent;
