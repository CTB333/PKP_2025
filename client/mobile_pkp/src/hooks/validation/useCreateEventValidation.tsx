import React from 'react';
import {useCreateEventContext} from '../../context/pages/CreateEventProvider';
import {areIntervalsOverlapping, addDays} from 'date-fns';
import {produce} from 'immer';
import {useAssetStore} from '../../stores/useAssetStore';
import {IEvent} from '../../interfaces/event';
import AddressUtils from '../../utils/address';

type UseCreateEventValidationProps = {
  eventId?: string;
  event?: IEvent;
};

export const useCreateEventValidation = ({
  eventId,
  event,
}: UseCreateEventValidationProps) => {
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
  } = useCreateEventContext();

  const {
    asset,
    cropAsset,
    setUploadedAsset,
    setUploadedAssetCrop,
    clearAll: clearAllAssets,
  } = useAssetStore();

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
        listDate => listDate.dateId === date.dateId,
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

    if (parseFloat(vendorCharge) !== event.vendorCharge) return true;
    if (parseFloat(vendorDepositCharge) !== event.vendorDepositCharge)
      return true;
    if (vendorsMustPay !== event.vendorsMustPay) return true;
    if (vendorsMustPayDeposit !== event.vendorsMustPayDeposit) return true;
    if (vendorAppOpenUntil !== event.vendorAppOpenUntil) return true;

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
        `Vendor applications can not be open later than the end of the last day of the event`,
      );
    return true;
  };

  return {
    getEarliestDate,
    isDatesValid,
    isAddressValid,
    isValid,

    hasEditEventAddressChanged,
    hasAddressChanged,
    hasEditEventDatesChanged,
    hasEditEventBeenEdited,
    hasCreateEventBeenEdited,
    hasEventBeenEdited,
  };
};
