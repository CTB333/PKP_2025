import React from 'react';
import PageScroll from '../../components/PageScroll';
import {EventServiceManagerScreenProps} from '../../navigation/TypesScreens';
import useEventServiceManager from '../../hooks/pages/useEventServiceManager';
import PageLoading from '../../components/PageLoading';
import OutlinedCard from '../../components/cards/OutlinedCard';
import useHeader from '../../hooks/components/useHeader';
import Spacing from '../../components/Spacing';
import Accordion from '../../components/Accordion';
import {View} from 'react-native';
import {IconButton, Text, useTheme} from 'react-native-paper';
import STYLES from '../../styles';
import CheckboxInput from '../../components/inputs/CheckboxInput';
import {EnlistableStatus} from '../../interfaces/enlistable';
import {PaymentStatus} from '../../interfaces/payment';
import EventDate from '../../components/cards/EventDate';
import EventServiceOfferRefundForEditsModal from '../../components/modals/EventServiceOfferRefundForEditsModal';
import {PageNames} from '../../navigation/PageNames';

const EventServiceManagerPage = ({
  navigation,
  route,
}: EventServiceManagerScreenProps) => {
  const theme = useTheme();

  const {
    event,
    eventService,
    eventDeposit,
    eventPayment,
    service,
    pageLoading,
    accordionOpen,
    removeLoad,
    applicationDates,
    eventAttended,

    showEventEdited,
    closeEventEdited,

    closeAllModals,
    toggleAccordion,
    openCheckout,
    removeEventService,
  } = useEventServiceManager({
    ...route.params,
    goBack: () => navigation.goBack(),
  });

  useHeader({
    pageName: PageNames.EventServiceManager,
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
    title: `Manage event service`,
    deps: [event?.title],
  });

  if (pageLoading || !eventService || !event) return <PageLoading />;

  const toService = () => {
    closeAllModals();
    navigation.navigate(`ServiceDetails`, {serviceId: route.params.serviceId});
  };

  const toEvent = () => {
    closeAllModals();
    navigation.navigate(`EventDetails`, {eventId: route.params.eventId});
  };

  const toCreateEventApplication = () => {
    closeAllModals();
    navigation.navigate(`CreateEventApplication`, {
      eventId: route.params.eventId,
      prevApplicant: true,
    });
  };

  return (
    <PageScroll>
      <Accordion
        initialIsOpen
        header={isOpen => (
          <Accordion.Header
            title="Applied to dates"
            variant={Accordion.HeaderVariant.Underline}
            isOpen={isOpen}
          />
        )}
        content={
          <>
            {applicationDates.map((date, index) => (
              <EventDate
                key={date.dateId}
                label={`Day ${index + 1}${
                  eventService.dates.includes(date.dateId)
                    ? ` - ${
                        eventService.status === EnlistableStatus.Accepted
                          ? 'Accepted'
                          : 'Applied'
                      }`
                    : ''
                }`}
                date={date}
              />
            ))}
          </>
        }
      />

      <Spacing vertical={10} />

      <Accordion
        control={{open: accordionOpen, toggle: toggleAccordion}}
        header={isOpen => (
          <Accordion.Header
            title="Event service checklist"
            variant={Accordion.HeaderVariant.Underline}
            isOpen={isOpen}
          />
        )}
        content={
          <View>
            {event.vendorsMustPayDeposit && (
              <>
                <CheckboxInput
                  checked={eventDeposit?.status === PaymentStatus.Paid}
                  label="Deposit Paid"
                />
                <Spacing vertical={15} />
              </>
            )}

            <>
              <CheckboxInput
                checked={eventService.status === EnlistableStatus.Accepted}
                label="Get Accepted to Event"
              />
              <Spacing vertical={15} />
            </>

            {event.vendorsMustPay && (
              <>
                <CheckboxInput
                  disabled={eventService.status !== EnlistableStatus.Accepted}
                  checked={eventPayment?.status === PaymentStatus.Paid}
                  label="Event Fee Paid"
                  color={
                    eventPayment?.status !== PaymentStatus.Paid
                      ? theme.colors.primary
                      : undefined
                  }
                  fontWeight={
                    eventPayment?.status !== PaymentStatus.Paid
                      ? 'bold'
                      : undefined
                  }
                  onPress={
                    eventPayment?.status !== PaymentStatus.Paid
                      ? openCheckout
                      : undefined
                  }
                />
                <Spacing vertical={15} />
              </>
            )}

            <CheckboxInput
              disabled={eventPayment?.status !== PaymentStatus.Paid}
              checked={eventAttended}
              label="Event Attended"
            />
            <Spacing vertical={15} />
          </View>
        }
      />
      <Spacing vertical={30} />

      <OutlinedCard
        title="Update Application"
        endIcon={'chevron-right'}
        onPress={toCreateEventApplication}
      />
      <Spacing vertical={15} />

      <OutlinedCard
        title="View Event"
        subTitle={event?.title}
        endIcon={'chevron-right'}
        onPress={toEvent}
      />
      <Spacing vertical={15} />

      <OutlinedCard
        title="View Service"
        subTitle={service?.title}
        endIcon={'chevron-right'}
        onPress={toService}
      />
      <Spacing vertical={15} />

      <OutlinedCard
        activeBorderColor={theme.colors.background}
        activeBgColor={theme.colors.error}
        borderColor={removeLoad ? theme.colors.background : theme.colors.error}
        bgcolor={removeLoad ? theme.colors.error : theme.colors.background}
        title="Rescind application"
        endIcon={'trash-can'}
        onPress={removeEventService}
        loading={removeLoad}
        loadingColor={theme.colors.background}
      />

      <EventServiceOfferRefundForEditsModal
        isVisible={showEventEdited}
        onDismiss={closeEventEdited}
        event={event}
      />

      <Spacing vertical={250} />
    </PageScroll>
  );
};

export default EventServiceManagerPage;
