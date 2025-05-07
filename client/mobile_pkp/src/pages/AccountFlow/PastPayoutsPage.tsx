import React from 'react';
import PageScroll from '../../components/PageScroll';
import useHeader from '../../hooks/components/useHeader';
import {PastPayoutsScreenProps} from '../../navigation/TypesScreens';
import usePastPayoutsPage from '../../hooks/pages/usePastPayoutsPage';
import PayoutCard from '../../components/cards/PayoutCard';
import {View} from 'react-native';
import Spacing from '../../components/Spacing';
import {PageNames} from '../../navigation/PageNames';

const PastPayoutsPage = ({navigation}: PastPayoutsScreenProps) => {
  useHeader({
    pageName: PageNames.PastPayouts,
    title: 'Past Payouts',
    leftIcons: [
      {
        icon: 'arrow-left',
        onPress: () => navigation.goBack(),
      },
    ],
    rightIcons: [],
  });

  const {user} = usePastPayoutsPage({navigation});

  return (
    <PageScroll>
      {user.payoutInfo!.payouts.map(payout => (
        <View key={payout.payoutId}>
          <PayoutCard payout={payout} />
          <Spacing vertical={15} />
        </View>
      ))}
    </PageScroll>
  );
};

export default PastPayoutsPage;
