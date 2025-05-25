import React, {useRef} from 'react';
import {CreateEventScreenProps} from '../../navigation/TypesScreens';
import useHeader from '../../hooks/components/useHeader';
import Spacing from '../../components/Spacing';
import useCreateEvent from '../../hooks/pages/useCreateEvent';
import PageScroll from '../../components/PageScroll';
import SelectMulti from '../../components/inputs/SelectMulti';
import {AllServiceTypes} from '../../interfaces/serviceTypes';
import AutoCompleteAddress from '../../components/inputs/AutoCompleteAddress';
import ImageInput, {
  ImageInputRefHandle,
} from '../../components/inputs/ImageInput';
import PageScrollFAB from '../../components/buttons/PageScrollFAB';
import FormInput from '../../components/inputs/FormInput';
import FormHeader from '../../components/FormHeader';
import Switch from '../../components/inputs/Switch';
import DateInput from '../../components/inputs/DateInput';
import CreatePaidEventWarningModal from '../../components/modals/CreatePaidEventWarningModal';
import PageLoading from '../../components/PageLoading';
import UpdateEventWarningModal from '../../components/modals/UpdateEventWarningModal';
import {PageNames} from '../../navigation/PageNames';
import EventDateInput from '../../components/inputs/EventDateInput';
import PayoutSignUpModal from '../../components/modals/PayoutSignUpModal';

const CreateEvent = ({navigation, route}: CreateEventScreenProps) => {
  const eventId = route.params?.eventId;

  const imageRef = useRef<ImageInputRefHandle>(null);

  useHeader({
    pageName: PageNames.CreateEvent,
    leftIcons: [
      {
        icon: 'arrow-left',
        onPress: () => {
          imageRef.current?.closeSheet();
          clearAllAssets();
          navigation.goBack();
        },
      },
    ],
    rightIcons: [
      {
        icon: 'test-tube',
        menuOptions: [
          {title: 'Prefill random', onPress: () => createTestData('random')},
          {title: 'Prefill quick', onPress: () => createTestData('quick')},
          {title: 'Prefill medium', onPress: () => createTestData('medium')},
          {title: 'Prefill long', onPress: () => createTestData('long')},
        ],
      },
    ],
    title: 'Create Event',
  });

  const {
    user,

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

    showPaidEventWarning,
    openPaidEventWarning,
    closePaidEventWarning,

    showEditEventWarning,
    openEditEventWarning,
    closeEditEventWarning,

    showPayoutSignUpModal,
    openPayoutSignUpModal,
    closePayoutSignUpModal,

    toggleVendorMustPay,
    toggleVendorMustPayDeposit,
    toggleVendorAppOpenUntil,
    setVendorAppOpenUntil,
    setVendorCategories,
    setAddress,
    onDateChange,
    getDateAtIndex,

    hasEventBeenEdited,
    hasEditEventDatesChanged,
    hasAddressChanged,
    changeRenderDates,
    isDateInputDisabled,

    clearAllAssets,

    submitCreate,
    submitEdit,

    createTestData,
  } = useCreateEvent({
    eventId,
    navigate: eventId => {
      imageRef.current?.closeSheet();
      closeEditEventWarning();
      closePaidEventWarning();
      navigation.replace('EventManager', {eventId});
    },
  });

  const onContinueCreate = () => {
    closePaidEventWarning();
    submitCreate();
  };

  const onContinueEdit = () => {
    closeEditEventWarning();
    submitEdit();
  };

  const toPayoutSignUp = () => {
    closePayoutSignUpModal();
    navigation.navigate(`PayoutSignUp`, {fromNotification: true});
  };

  const onFABCreate = () => {
    if (!user.payoutInfo.isValid && vendorsMustPay)
      return openPayoutSignUpModal();

    if (vendorsMustPay) return openPaidEventWarning();

    submitCreate();
  };

  const onFABEdit = () => {
    // Only show the warning modal if the dates of the event
    // or the address of the event has changed
    if (hasEditEventDatesChanged() || hasAddressChanged())
      return openEditEventWarning();

    submitEdit();
  };

  if (eventId && !event) return <PageLoading />;

  return (
    <PageScroll
      outside={
        <PageScrollFAB
          icon="pencil-plus"
          label={eventId ? 'Update' : 'Create'}
          onPress={eventId ? onFABEdit : onFABCreate}
          loading={loading}
          disabled={loading || !hasEventBeenEdited()}
        />
      }>
      <>
        <ImageInput ref={imageRef} />
        <Spacing vertical={15} />

        <FormInput control={control} name="title" placeHolder="Event Title" />
        <Spacing vertical={10} />

        <FormInput
          control={control}
          name="desc"
          placeHolder="Event Description"
          multiLine
        />
        <Spacing vertical={10} />

        <AutoCompleteAddress
          label="Event Address"
          value={address}
          setValue={setAddress}
        />
        <Spacing vertical={25} />
      </>

      <>
        <FormHeader title={`Solicit Vendors`} />
        <FormInput
          control={control}
          name="vendorDesc"
          placeHolder="Looking for vendors with..."
          multiLine
        />
        <Spacing vertical={10} />

        <SelectMulti
          label="Looking for vendors that offer..."
          maxValues={5}
          inputValue={vendorCategories.join(', ').trim()}
          values={vendorCategories}
          setValue={setVendorCategories}
          data={AllServiceTypes.map(v => ({value: v, label: v}))}
        />
        <Spacing vertical={10} />

        {!eventId && vendorsMustPay && (
          <>
            <FormInput
              control={control}
              name="vendorCharge"
              inputMode="decimal"
              keyboardType="decimal-pad"
              placeHolder="Vendor attendance fee"
              hidden={!vendorsMustPay}
              rules={
                vendorsMustPay
                  ? {
                      required: `Missing vendor attendance fee`,
                      min: {value: 1, message: `Missing vendor attendance fee`},
                    }
                  : {required: false}
              }
            />
            <Spacing vertical={10} />
          </>
        )}

        {!eventId && (
          <>
            <Switch
              label="Vendors must pay fee to attend event"
              active={vendorsMustPay}
              onChange={toggleVendorMustPay}
            />
            <Spacing vertical={vendorsMustPayDeposit ? 10 : 15} />
          </>
        )}

        <FormInput
          control={control}
          inputMode="decimal"
          keyboardType="decimal-pad"
          name="vendorDepositCharge"
          placeHolder="Vendor application deposit fee"
          hidden={!vendorsMustPayDeposit}
          rules={
            vendorsMustPayDeposit
              ? {
                  required: `Missing vendor application deposit fee`,
                  min: {
                    value: 1,
                    message: `Missing vendor application deposit fee`,
                  },
                }
              : {required: false}
          }
        />

        {!eventId && (
          <>
            <Spacing vertical={10} />
            <Switch
              label="Vendors must pay deposit when sending an application"
              active={vendorsMustPayDeposit}
              onChange={toggleVendorMustPayDeposit}
            />
          </>
        )}

        {vendorsMustPay && (
          <Spacing vertical={vendorAppOpenUntilCustom ? 15 : 10} />
        )}

        {!eventId && (
          <>
            {vendorAppOpenUntilCustom && (
              <>
                <DateInput
                  type="datetime"
                  label="Allow vendor applications until"
                  value={vendorAppOpenUntil}
                  setValue={setVendorAppOpenUntil}
                />
                <Spacing vertical={10} />
              </>
            )}

            <Switch
              label="Applications end on custom date"
              active={vendorAppOpenUntilCustom}
              onChange={toggleVendorAppOpenUntil}
            />
            <Spacing vertical={25} />
          </>
        )}
      </>

      <>
        <EventDateInput
          header={`Day 1`}
          index={0}
          showAdd={renderDates === 1}
          date={getDateAtIndex(0)}
          onChange={onDateChange}
          onAdd={() => changeRenderDates(true)}
        />
        <EventDateInput
          header={`Day 2`}
          index={1}
          hidden={renderDates < 2}
          showAdd={renderDates === 2}
          showRemove={renderDates === 2}
          lastDate={getDateAtIndex(0)}
          date={getDateAtIndex(1)}
          onChange={onDateChange}
          onAdd={() => changeRenderDates(true)}
          onSub={() => changeRenderDates(false)}
        />
        <EventDateInput
          header={`Day 3`}
          index={2}
          hidden={renderDates < 3}
          showAdd={renderDates === 3}
          showRemove={renderDates === 3}
          lastDate={getDateAtIndex(1)}
          date={getDateAtIndex(2)}
          onChange={onDateChange}
          onAdd={() => changeRenderDates(true)}
          onSub={() => changeRenderDates(false)}
        />
        <EventDateInput
          header={`Day 4`}
          index={3}
          hidden={renderDates < 4}
          showRemove={renderDates === 4}
          lastDate={getDateAtIndex(2)}
          date={getDateAtIndex(3)}
          onChange={onDateChange}
          onSub={() => changeRenderDates(false)}
        />
        <Spacing vertical={250} />
      </>

      <CreatePaidEventWarningModal
        isVisible={showPaidEventWarning}
        onDismiss={closePaidEventWarning}
        onContinue={onContinueCreate}
      />

      <UpdateEventWarningModal
        isVisible={showEditEventWarning}
        onDismiss={closeEditEventWarning}
        onContinue={onContinueEdit}
      />

      <PayoutSignUpModal
        isVisible={showPayoutSignUpModal}
        onDismiss={closePayoutSignUpModal}
        onComplete={toPayoutSignUp}
      />
    </PageScroll>
  );
};

export default CreateEvent;
