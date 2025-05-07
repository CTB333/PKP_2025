import React from 'react';
import Page from '../../components/Page';
import {NotificationScreenProps} from '../../navigation/TypesScreens';
import {PageNames} from '../../navigation/PageNames';
import useHeader from '../../hooks/components/useHeader';
import PageLoading from '../../components/PageLoading';
import useNotificationPage from '../../hooks/pages/useNotificationPage';
import {View} from 'react-native';
import {Text} from 'react-native-paper';
import STYLES from '../../styles';
import Spacing from '../../components/Spacing';
import {timeAgo} from '../../utils/dates';
import Button from '../../components/buttons/Button';
import {NotificationType} from '../../interfaces/notifications';

const NotificationPage = ({navigation, route}: NotificationScreenProps) => {
  const {
    params: {type, notificationId},
  } = route;
  useHeader({
    pageName: PageNames.Notification,
    title: `${type === NotificationType.User ? 'Account' : type} Notification`,
    leftIcons: [{icon: 'arrow-left', onPress: () => navigation.goBack()}],
    rightIcons: [],
  });

  const {notification, buttonText, onPress} = useNotificationPage({
    notificationId,
    navigation,
  });

  if (!notification) return <PageLoading />;

  return (
    <Page>
      <Text style={[STYLES.textCenter]} variant="titleLarge">
        {notification.title}
      </Text>
      <Spacing vertical={15} />
      <Text style={[STYLES.textCenter]} variant="titleMedium">
        {timeAgo(new Date(notification.createdOn))}
      </Text>
      <View style={[STYLES.flex1]} />
      {buttonText && <Button text={buttonText} onPress={onPress} />}
    </Page>
  );
};

export default NotificationPage;
