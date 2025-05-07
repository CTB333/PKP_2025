import React from 'react';
import PageScroll from '../../components/PageScroll';
import {NotificationsScreenProps} from '../../navigation/TypesScreens';
import {View} from 'react-native';
import useNotificationsPage from '../../hooks/pages/useNotificationsPage';
import useHeader from '../../hooks/components/useHeader';
import OutlinedCard from '../../components/cards/OutlinedCard';
import Spacing from '../../components/Spacing';
import {minutesAhead, timeAgo} from '../../utils/dates';
import COLORS from '../../constants/Colors';
import Accordion from '../../components/Accordion';
import FormHeader from '../../components/FormHeader';
import STYLES from '../../styles';
import {Text} from 'react-native-paper';
import {PageNames} from '../../navigation/PageNames';
import {NotificationType} from '../../interfaces/notifications';

const NotificationsPage = ({navigation, route}: NotificationsScreenProps) => {
  const type = route.params.type;

  const {
    unseenNotifications,
    seenNotifications,
    today,

    seenNotifsOpen,
    toggleSeenNotifs,
  } = useNotificationsPage({
    type,
    navigation,
  });

  useHeader({
    pageName: PageNames.Notifications,
    title: `${type === NotificationType.User ? 'Account' : type} Notifications`,
    leftIcons: [{icon: 'arrow-left', onPress: () => navigation.goBack()}],
    rightIcons: [],
  });

  const toNotification = (notificationId: string) => () => {
    navigation.navigate('Notification', {type, notificationId});
  };

  return (
    <PageScroll>
      <FormHeader title="New Notifications" />
      {unseenNotifications.length > 0 ? (
        unseenNotifications.map((notif, index) => {
          return (
            <View key={notif.notificationId}>
              <OutlinedCard
                title={notif.title}
                titleBold
                titleLineNumber={2}
                subTitle={`${timeAgo(new Date(notif.createdOn))}`}
                onPress={toNotification(notif.notificationId)}
                endIcon={'chevron-right'}
              />
              <Spacing vertical={15} />
            </View>
          );
        })
      ) : (
        <View style={[STYLES.width, STYLES.center]}>
          <Text variant="titleMedium">You have no new notifications yet</Text>
        </View>
      )}

      <Spacing vertical={15} />

      <Accordion
        control={{open: seenNotifsOpen, toggle: toggleSeenNotifs}}
        header={isOpen => (
          <FormHeader
            title="Old Notifications"
            accordionButtonPress={toggleSeenNotifs}
            accordionIsOpen={isOpen}
          />
        )}
        content={
          <View style={[STYLES.width]}>
            {seenNotifications.map((notif, index) => {
              return (
                <View key={notif.notificationId}>
                  <OutlinedCard
                    title={notif.title}
                    titleBold
                    titleLineNumber={2}
                    subTitle={`${timeAgo(new Date(notif.createdOn))}`}
                    onPress={toNotification(notif.notificationId)}
                    endIcon={'chevron-right'}
                    borderColor={COLORS.disabled}
                    opacity={0.9}
                  />
                  <Spacing vertical={15} />
                </View>
              );
            })}
          </View>
        }
      />
      <Spacing vertical={250} />
    </PageScroll>
  );
};

export default NotificationsPage;
