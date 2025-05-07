import React from 'react';
import useHeader from '../../hooks/components/useHeader';
import {PaymentMethodsPageScreenProps} from '../../navigation/TypesScreens';
import PaymentMethodCard from '../../components/cards/PaymentMethodCard';
import PageScroll from '../../components/PageScroll';
import SetDefaultPaymentMethodModal from '../../components/modals/SetDefaultPaymentMethodModal';
import usePaymentMethods from '../../hooks/api/usePaymentMethods';
import {View} from 'react-native';
import Spacing from '../../components/Spacing';
import {PageNames} from '../../navigation/PageNames';

const PaymentMethodsPage = ({
  navigation,
  route,
}: PaymentMethodsPageScreenProps) => {
  const {
    user,
    method,
    isModalOpen,
    loading,
    deleting,

    closeAllModals,
    deleteMethod,
    submitDefaultCard,
    tooManyMethods,
    openModal,
    closeModal,
  } = usePaymentMethods();

  useHeader({
    pageName: PageNames.PaymentMethods,
    leftIcons: [
      {
        icon: 'arrow-left',
        onPress: () => {
          closeAllModals();
          navigation.goBack();
        },
      },
    ],
    rightIcons: [
      {
        icon: 'plus-circle',
        onPress: () => {
          if (user.paymentInfo.paymentMethods.length >= 3)
            return tooManyMethods();
          closeAllModals();
          navigation.navigate('CreatePaymentMethod');
        },
      },
    ],
    title: `Payment Methods`,
    deps: [user.paymentInfo.paymentMethods.length],
  });

  return (
    <PageScroll>
      {user.paymentInfo.paymentMethods.map(method => (
        <View key={method.paymentMethodId}>
          <PaymentMethodCard
            method={method}
            isActive={method.default}
            onPress={() => openModal(method)}
            onDelete={() => deleteMethod(method)}
            loading={deleting === method.paymentMethodId}
          />
          <Spacing vertical={15} />
        </View>
      ))}
      <SetDefaultPaymentMethodModal
        isVisible={isModalOpen}
        onDismiss={closeModal}
        method={method}
        onConfirm={submitDefaultCard}
        loading={loading}
      />
    </PageScroll>
  );
};

export default PaymentMethodsPage;
