import React from 'react';
import {useTheme} from 'react-native-paper';
import {useUserStore} from '../../stores/useUserStore';
import OutlinedCard from '../../components/cards/OutlinedCard';
import Spacing from '../../components/Spacing';
import useLogout from '../../hooks/api/useLogout';
import useHeader from '../../hooks/components/useHeader';
import {AccountScreenProps} from '../../navigation/TypesScreens';
import PageScroll from '../../components/PageScroll';
import UserImage from '../../components/UserImage';
import {userInitials} from '../../utils/toString';
import {PageNames} from '../../navigation/PageNames';
import useNotificationCounts from '../../hooks/utils/useNotificationCounts';
import {NotificationType} from '../../interfaces/notifications';

const AccountPage = ({navigation}: AccountScreenProps) => {
  const theme = useTheme();
  const {user} = useUserStore();
  const logout = useLogout();

  const {allAccountNotifications, newAccountNotifications} =
    useNotificationCounts();

  useHeader({
    pageName: PageNames.Account,
    leftIcons: [],
    title: 'My Account Nutz',
    rightIcons: [
      allAccountNotifications.length > 0
        ? {
            icon: 'bell',
            badge:
              newAccountNotifications.length > 0
                ? newAccountNotifications.length
                : undefined,
            onPress: () => {
              navigation.navigate('Notifications', {
                type: NotificationType.User,
              });
            },
          }
        : undefined,
    ],
    deps: [newAccountNotifications.length],
  });

  const toAccountInfo = () => navigation.navigate(`AccountInfo`);
  const toPaymentMethods = () => navigation.navigate(`PaymentMethods`);
  const toChangePassword = () => navigation.navigate(`ChangePassword`);
  const toPayoutFunds = () => navigation.navigate(`PayoutFunds`);
  const toPastPayments = () => navigation.navigate(`PastPayments`);
  const toCreateFeedback = () => navigation.navigate(`CreateFeedback`);

  return (
    <PageScroll>
      <UserImage label={userInitials(user)} />

      <Spacing vertical={50} />

      <OutlinedCard
        title="Change account info"
        endIcon={'account'}
        onPress={toAccountInfo}
      />
      <Spacing vertical={15} />
      <OutlinedCard
        onPress={toChangePassword}
        title="Change password"
        endIcon={'lock'}
      />
      <Spacing vertical={15} />
      <OutlinedCard
        title="Payout Funds"
        endIcon={'bank'}
        onPress={toPayoutFunds}
      />
      <Spacing vertical={15} />
      <OutlinedCard
        onPress={toPaymentMethods}
        title="Change payment info"
        endIcon={'credit-card'}
      />
      <Spacing vertical={15} />
      <OutlinedCard
        onPress={toPastPayments}
        title="View all payments"
        endIcon={'receipt'}
      />
      <Spacing vertical={15} />
      <OutlinedCard
        onPress={toCreateFeedback}
        title="Leave feedback"
        endIcon={'comment-plus'}
      />
      <Spacing vertical={15} />

      <OutlinedCard
        bgcolor={theme.colors.error}
        activeBgColor={theme.colors.background}
        borderColor={theme.colors.background}
        activeBorderColor={theme.colors.error}
        title="Logout"
        endIcon={'logout'}
        onPress={logout}
      />
      <Spacing vertical={150} />
    </PageScroll>
  );
};

export default AccountPage;
