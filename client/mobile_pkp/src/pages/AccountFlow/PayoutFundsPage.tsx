import React from 'react';
import PageScroll from '../../components/PageScroll';
import useHeader from '../../hooks/components/useHeader';
import {PayoutFundsScreenProps} from '../../navigation/TypesScreens';
import Spacing from '../../components/Spacing';
import OutlinedCard from '../../components/cards/OutlinedCard';
import {View} from 'react-native';
import STYLES from '../../styles';
import {Text, useTheme} from 'react-native-paper';
import usePayoutFundsPage from '../../hooks/pages/usePayoutFundsPage';
import PayoutSignUpModal from '../../components/modals/PayoutSignUpModal';
import PageLoading from '../../components/PageLoading';
import BarGraph from '../../components/graphs/BarGraph';
import GraphButtons from '../../components/graphs/GraphButtons';
import FundTitle from '../../components/FundTitle';
import {PageNames} from '../../navigation/PageNames';
import PageScrollFAB from '../../components/buttons/PageScrollFAB';
import {StackedBarGraph} from '../../components/graphs/StackedBarGraph';
import {hexOpacity} from '../../utils/colors';
import Log from '../../utils/log';

const PayoutFundsPage = ({navigation, route}: PayoutFundsScreenProps) => {
  const theme = useTheme();

  const {
    graphState,

    transferLoading,
    paymentsLoading,
    balances,

    showSignUpModal,
    closeSignUpModal,
    closeAllModals,

    getEventPayments,

    transferFunds,
  } = usePayoutFundsPage();

  const toPayoutSignUp = () => {
    closeAllModals();
    navigation.replace(`PayoutSignUp`);
  };

  useHeader({
    pageName: PageNames.PayoutFunds,
    title: 'Payout Funds',
    leftIcons: [
      {
        icon: 'arrow-left',
        onPress: () => navigation.goBack(),
      },
    ],
    rightIcons: [],
  });

  if (paymentsLoading) return <PageLoading />;

  const toViewAllFunds = () => {
    navigation.navigate(`ViewAllFunds`);
    closeAllModals();
  };

  const toPastPayouts = () => {
    navigation.navigate(`PastPayouts`);
    closeAllModals();
  };

  const closePayoutSignUpModal = () => {
    closeSignUpModal();
    navigation.goBack();
  };

  return (
    <PageScroll
      outside={
        <PageScrollFAB
          loading={transferLoading}
          icon="bank-transfer-in"
          label="Transfer Funds"
          onPress={transferFunds}
          disabled={balances.available === 0}
        />
      }
      onRefresh={getEventPayments}>
      {/* Available Funds */}
      <>
        <View style={[STYLES.center, STYLES.row, STYLES.spaceEvent]}>
          <FundTitle
            amount={balances.available}
            title={
              balances.pending > 0
                ? `$${balances.pending} pending`
                : `Available`
            }
            large
          />
        </View>
        <Spacing vertical={10} />
      </>

      <StackedBarGraph
        title="Funds"
        dataUpdating={graphState.graphLoading}
        barColors={[
          hexOpacity(theme.colors.secondary, 0.5),
          hexOpacity(theme.colors.primary, 1),
        ]}
        legend={['Collected', 'Available']}
        labels={graphState.graphLabels}
        data={graphState.graphData}
      />
      {/* <Text variant="bodyLarge">{Log.json(graphState.graphData)}</Text>
      <Text variant="bodyLarge">{Log.json(graphState.graphLabels)}</Text> */}
      <Spacing vertical={10} />
      <GraphButtons
        onLeft={graphState.canSub ? graphState.subPage : undefined}
        onRight={graphState.canAdd ? graphState.addPage : undefined}
      />

      <Spacing vertical={10} />

      <OutlinedCard
        title="View all payments"
        endIcon={'chevron-right'}
        onPress={toViewAllFunds}
      />

      <Spacing vertical={15} />

      <OutlinedCard
        title="Past Payouts"
        endIcon={'chevron-right'}
        onPress={toPastPayouts}
      />

      <PayoutSignUpModal
        isVisible={showSignUpModal}
        onDismiss={closePayoutSignUpModal}
        onComplete={toPayoutSignUp}
      />
    </PageScroll>
  );
};

export default PayoutFundsPage;
