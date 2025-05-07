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
    eventDates,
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
    title: `Manage Event Service`,
    deps: [event?.title],
  });

  if (pageLoading) return <PageLoading />;

  if (!eventService || !event) {
    return (
      <PageLoading
        goBack={() => {
          closeAllModals();
          navigation.goBack();
        }}
      />
    );
  }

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
      {eventDates.map((date, index) => (
        <EventDate
          key={date.dateId}
          isActive={eventService.dates.includes(date.dateId)}
          label={`Day ${index + 1}`}
          date={date}
        />
      ))}
      <Spacing vertical={5} />

      <Accordion
        control={{open: accordionOpen, toggle: toggleAccordion}}
        header={isOpen => (
          <View
            style={[
              STYLES.row,
              STYLES.center,
              STYLES.space,
              STYLES.borderBottom,
              {marginBottom: isOpen ? 15 : 0},
            ]}>
            <Text variant="titleLarge" style={[STYLES.bold]}>
              Event Service Checklist
            </Text>
            <IconButton icon={isOpen ? 'chevron-up' : 'chevron-down'} />
          </View>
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
      <Spacing vertical={accordionOpen ? 15 : 30} />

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
