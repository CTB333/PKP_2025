import React from 'react';
import PageScroll from '../../components/PageScroll';
import {CreateEventApplicationPageScreenProps} from '../../navigation/TypesScreens';
import {useTheme} from 'react-native-paper';
import useHeader from '../../hooks/components/useHeader';
import {LoadingCards} from '../../components/cards/LoadingCards';
import ServiceCard from '../../components/cards/ServiceCard';
import {useServiceApplication} from '../../hooks/pages/useServiceApplication';
import PageScrollFAB from '../../components/buttons/PageScrollFAB';
import SelectDatesModal from '../../components/modals/SelectDatesModal';
import ServiceApplicationWarningModal from '../../components/modals/ServiceApplicationWarningModal';
import ServiceDepositNoticeModal from '../../components/modals/ServiceDepositNoticeModal';
import PageLoading from '../../components/PageLoading';
import Spacing from '../../components/Spacing';
import {PageNames} from '../../navigation/PageNames';

const CreateEventApplicationPage = ({
  navigation,
  route,
}: CreateEventApplicationPageScreenProps) => {
  const theme = useTheme();
  const eventId = route.params.eventId;
  const prevApplicant = route.params.prevApplicant;

  const {
    event,
    dates,
    services,
    loading,
    applicationLoading,
    isRemoving,

    selectedServices,
    chosenDates,

    showSelectModal,
    showApplyWarning,
    showDepositNoticeModal,
    depositPaid,

    closeAllModals,

    openCheckout,

    openDepositNoticeModal,
    closeDepositNoticeModal,

    closeApplyWarning,

    createUpdateServiceDates,
    closeSelectModal,

    selectUnselectService,
    selectUnselectDate,

    createApplication,

    onFAB,
  } = useServiceApplication({
    eventId,
    prevApplicant,
    navigate: () => {
      closeAllModals();
      if (isRemoving) navigation.goBack();
      navigation.goBack();
    },
  });

  useHeader({
    pageName: PageNames.CreateEventApplication,
    leftIcons: [
      {
        icon: 'arrow-left',
        onPress: () => {
          closeAllModals();
          navigation.goBack();
        },
      },
    ],
    rightIcons: [],
    title: `Apply to Event`,
    subTitle: event?.title,
    deps: [event?.title],
  });

  if (applicationLoading) return <PageLoading />;

  return (
    <PageScroll
      outside={
        <PageScrollFAB
          onPress={onFAB}
          disabled={prevApplicant ? undefined : selectedServices.length === 0}
          loading={
            prevApplicant && depositPaid ? undefined : applicationLoading
          }
          icon="send"
          label={
            isRemoving
              ? `Rescind Service Application`
              : `${prevApplicant ? 'Reapply' : 'Apply'}${
                  applicationLoading ? 'ing' : ''
                } with ${selectedServices.length} Services`
          }
        />
      }>
      {loading ? (
        <LoadingCards />
      ) : (
        services.map(service => {
          const isActive = selectedServices.includes(service.serviceId);
          return (
            <ServiceCard
              key={service.serviceId}
              {...service}
              isActive={isActive}
              outline
              onPress={() => selectUnselectService(service.serviceId)}
            />
          );
        })
      )}

      <Spacing vertical={300} />

      <SelectDatesModal
        isVisible={showSelectModal}
        close={closeSelectModal}
        title="Select Dates To Apply To"
        submitText={
          chosenDates.length === 0
            ? 'Unselect service'
            : 'Select service with dates'
        }
        dates={dates}
        chosenDates={chosenDates}
        onSelect={selectUnselectDate}
        onSubmit={createUpdateServiceDates}
      />

      {event && (
        <ServiceApplicationWarningModal
          isVisible={showApplyWarning}
          event={event}
          close={closeApplyWarning}
          onContinue={() => {
            closeApplyWarning();

            if (
              !depositPaid &&
              (event.vendorsMustPay || event.vendorsMustPayDeposit)
            )
              openDepositNoticeModal();
            else createApplication();
          }}
          loading={applicationLoading}
        />
      )}

      {event && (
        <ServiceDepositNoticeModal
          isVisible={showDepositNoticeModal}
          onDismiss={closeDepositNoticeModal}
          onContinue={() => {
            closeDepositNoticeModal();
            openCheckout();
          }}
          event={event}
        />
      )}
    </PageScroll>
  );
};

export default CreateEventApplicationPage;
