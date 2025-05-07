import React from 'react';
import PageScroll from '../../components/PageScroll';
import {ActivityIndicator, Text, useTheme} from 'react-native-paper';
import useHeader from '../../hooks/components/useHeader';
import {EventManagerScreenProps} from '../../navigation/TypesScreens';
import useEventManager from '../../hooks/pages/useEventManager';
import Page from '../../components/Page';
import {Dimensions, View} from 'react-native';
import STYLES from '../../styles';
import OutlinedCard from '../../components/cards/OutlinedCard';
import Spacing from '../../components/Spacing';
import toString from '../../utils/toString';
import BarGraph from '../../components/graphs/BarGraph';
import LineGraph from '../../components/graphs/LineGraph';
import GraphButtons from '../../components/graphs/GraphButtons';
import GraphSettingsModal from '../../components/modals/EventManager/GraphSettingsModal';
import {
  XAxisType,
  WeekLabels,
} from '../../hooks/components/useEventManagerGraph';
import {PageNames} from '../../navigation/PageNames';

const SCREENWIDTH = Dimensions.get('screen').width;

const EventManagerPage = ({navigation, route}: EventManagerScreenProps) => {
  const theme = useTheme();
  const eventId = route.params.eventId;

  const {
    event,
    loading,
    removeLoad,
    showRefundWarning,
    eventIsOver,
    graph,

    deleteEvent,
  } = useEventManager({
    eventId,
    onRemove: () => navigation.navigate(`App`, {screen: 'Scheduled'}),
  });

  useHeader({
    pageName: PageNames.EventManager,
    leftIcons: [{icon: 'arrow-left', onPress: () => navigation.goBack()}],
    rightIcons: [
      {
        icon: 'pencil',
        onPress: () => navigation.navigate(`CreateEvent`, {eventId}),
      },
    ],
    title: `Manage Event`,
    subTitle: event?.title,
    deps: [toString(event)],
  });

  if (loading)
    return (
      <Page>
        <View style={[STYLES.flex1, STYLES.center]}>
          {loading ? (
            <ActivityIndicator
              animating
              color={theme.colors.primary}
              size={'large'}
            />
          ) : (
            <View style={[STYLES.center]}>
              <Text variant="titleLarge">Something went wrong...</Text>
              <Text variant="titleLarge">
                The event you are looking for could not be found
              </Text>
            </View>
          )}
        </View>
      </Page>
    );

  const toViewApplicants = () =>
    navigation.navigate(`ViewServiceApplicants`, {
      eventId,
      enlistedOnly: eventIsOver,
    });

  return (
    <PageScroll
      topComponent={
        showRefundWarning &&
        event?.vendorsMustPayDeposit && (
          <View style={[STYLES.center, STYLES.row]}>
            <Text variant="titleMedium">**</Text>
            <Spacing horizontal={2} />
            <Text
              style={[STYLES.textCenter, {width: (SCREENWIDTH / 5) * 4}]}
              variant="titleSmall">
              Services that are not accepted into your event and fully paid will
              be refunded when the event is over
            </Text>
            <Spacing horizontal={2} />
            <Text variant="titleMedium">**</Text>
          </View>
        )
      }>
      <View style={[STYLES.center]}>
        <Text style={[{fontWeight: 'bold'}]} variant="titleLarge">
          {graph.year}{' '}
          {graph.xAxisType !== XAxisType.Monthly ? `- ${graph.month}` : ''}
        </Text>
        {graph.xAxisType === XAxisType.Daily && (
          <Text style={[{fontWeight: 'bold'}]} variant="titleLarge">
            {WeekLabels[graph.week]}
          </Text>
        )}
        <Spacing vertical={10} />
      </View>

      {graph.isBarChart ? (
        <BarGraph data={graph.data} />
      ) : (
        <LineGraph data={graph.data} />
      )}

      <Spacing vertical={10} />
      <GraphButtons {...graph.getGraphButtonProps()} />
      <Spacing vertical={10} />

      <OutlinedCard
        title={'Manage Event Services'}
        titleBold
        endIcon={'chevron-right'}
        onPress={toViewApplicants}
      />
      <Spacing vertical={15} />

      <OutlinedCard
        borderColor={theme.colors.error}
        activeBorderColor={theme.colors.background}
        activeBgColor={theme.colors.error}
        title="Delete Event"
        endIcon={'trash-can'}
        onPress={deleteEvent}
        loading={removeLoad}
      />

      <GraphSettingsModal {...graph.getGraphSettingProps()} />
    </PageScroll>
  );
};

export default EventManagerPage;
