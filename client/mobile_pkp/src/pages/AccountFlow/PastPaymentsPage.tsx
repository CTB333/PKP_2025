import React from 'react';
import PageScroll from '../../components/PageScroll';
import useHeader from '../../hooks/components/useHeader';
import {PastPaymentsPageScreenProps} from '../../navigation/TypesScreens';
import usePastPaymentsPage from '../../hooks/pages/usePastPaymentsPage';
import {View} from 'react-native';
import PaymentCard from '../../components/cards/PaymentCard';
import Spacing from '../../components/Spacing';
import FormHeader from '../../components/FormHeader';
import Page from '../../components/Page';
import STYLES from '../../styles';
import {Text} from 'react-native-paper';
import PageLoading from '../../components/PageLoading';
import {PageNames} from '../../navigation/PageNames';

const PastPaymentsPage = ({navigation}: PastPaymentsPageScreenProps) => {
  useHeader({
    pageName: PageNames.PastPayments,
    title: `Past Payments`,
    leftIcons: [
      {
        icon: 'arrow-left',
        onPress: () => navigation.goBack(),
      },
    ],
    rightIcons: [],
  });

  const {payments, events, loading} = usePastPaymentsPage();

  if (loading) return <PageLoading />;

  return payments.length === 0 ? (
    <Page>
      <View style={[STYLES.center, STYLES.flex1]}>
        <Text variant="titleMedium">You have not made any payments yet</Text>
      </View>
    </Page>
  ) : (
    <PageScroll>
      {payments
        .sort((a, b) => b.createdOn - a.createdOn)
        .map((payment, index, arr) => {
          const lastPaymentDate =
            index !== 0
              ? new Date(arr[index - 1].createdOn).toLocaleDateString()
              : '';
          const createdOn = new Date(payment.createdOn).toLocaleDateString();

          const paymentsAreSameDay = createdOn === lastPaymentDate;
          return (
            <View key={payment.paymentId}>
              {!paymentsAreSameDay && (
                <FormHeader title={`Made on ${createdOn}`} leftAlign />
              )}
              {/* {!paymentsAreSameDay && <Spacing vertical={5} />} */}
              <PaymentCard
                payment={payment}
                event={events.find(event => event.eventId === payment.eventId)}
              />
              <Spacing vertical={15} />
            </View>
          );
        })}
    </PageScroll>
  );
};

export default PastPaymentsPage;
