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
import {useCreateEventModals} from '../components/useCreateEventModals';
import {useCreateEventContext} from '../../context/pages/CreateEventProvider';
import {useCreateEventValidation} from '../validation/useCreateEventValidation';

type UseCreateEvent = {
  eventId?: string;
  navigate: (eventId: string) => void;
};

const useCreateEvent = ({eventId, navigate}: UseCreateEvent) => {
  const {user: _user, setUser} = useUserStore();

  const successMsg = useSuccessSnackBar();

  const {event} = useGetEvent({eventId, fireOnNavigate: true});
  const {post} = useFetch();
  const {upload} = useUploadFile();

  const {
    asset,
    cropAsset,
    setUploadedAsset,
    setUploadedAssetCrop,
    clearAll: clearAllAssets,
  } = useAssetStore();

  const createEventModalStates = useCreateEventModals();

  const {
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
    // error,

    // title,
    // desc,
    // vendorCharge,
    // vendorDepositCharge,
    // vendorDesc,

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
  } = useCreateEventContext();

  const {
    // getEarliestDate,
    // isDatesValid,
    // isAddressValid,
    isValid,

    // hasEditEventAddressChanged,
    hasAddressChanged,
    hasEditEventDatesChanged,
    // hasEditEventBeenEdited,
    // hasCreateEventBeenEdited,
    hasEventBeenEdited,
  } = useCreateEventValidation({eventId, event});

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

    setValue('vendorCharge', event.vendorCharge.toString());
    setValue('vendorDepositCharge', event.vendorDepositCharge.toString());
    setVendorsMustPay(event.vendorsMustPay);
    setVendorsMustPayDeposit(event.vendorsMustPayDeposit);
    setVendorAppOpenUntil(event.vendorAppOpenUntil);
    setVendorAppOpenUntilCustom(
      event.dates[event.dates.length - 1].end !== event.vendorAppOpenUntil,
    );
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

  const submitEdit = handleSubmit(async formData => {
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
      ...formData,

      vendorCharge: parseFloat(formData.vendorCharge),
      vendorDepositCharge: parseFloat(formData.vendorDepositCharge),

      userId: _user.userId,
      eventId,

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

    ...createEventModalStates,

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
