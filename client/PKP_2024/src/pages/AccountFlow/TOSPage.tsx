import React from 'react';
import PageScroll from '../../components/PageScroll';
import useHeader from '../../hooks/components/useHeader';
import {PageNames} from '../../navigation/PageNames';
import {TOSScreenProps} from '../../navigation/TypesScreens';
import {Linking, TouchableOpacity, View} from 'react-native';
import STYLES from '../../styles';
import {Text, useTheme} from 'react-native-paper';
import CONSTANTS from '../../constants/Constants';
import InAppBrowser from 'react-native-inappbrowser-reborn';

const TOSPage = ({navigation}: TOSScreenProps) => {
  const theme = useTheme();

  useHeader({
    leftIcons: [
      {
        icon: 'arrow-left',
        onPress: () => navigation.goBack(),
      },
    ],
    rightIcons: [],
    title: 'Terms of Service',
    pageName: PageNames.TOS,
  });

  const openStripeTOS = () => {
    const url = 'https://stripe.com/connect-account/legal/recipient';
    (async () => {
      try {
        if (await InAppBrowser.isAvailable())
          await InAppBrowser.open(url, {
            // IOS
            animated: true,
            modalEnabled: true,
            modalPresentationStyle: 'pageSheet',
            preferredBarTintColor: theme.colors.primary,
            preferredControlTintColor: theme.colors.background,
            // Android
          });
        else if (await Linking.canOpenURL(url)) await Linking.openURL(url);
      } catch (err: any) {
        console.log(`Open Stripe TOS Error:`);
        console.log(err);
        console.log(``);
      }
    })();
  };

  return (
    <PageScroll>
      <View style={[STYLES.width, STYLES.center]}>
        <Text style={[]} variant="bodyMedium">
          Payment processing services for organizers and vendors on Pokopala are
          provided by Stripe and are subject to the Stripe Connected Account
          Agreement , which includes the{' '}
          <Text
            style={[STYLES.bold, {color: theme.colors.primary}]}
            variant="bodyMedium"
            onPress={openStripeTOS}>
            Stripe Terms of Service
          </Text>
          (collectively, the “Stripe Services Agreement”). By agreeing to these
          terms or continuing to operate as a organizers or vendors on Pokopala,
          you agree to be bound by the Stripe Services Agreement, as the same
          may be modified by Stripe from time to time. As a condition of
          Pokopala enabling payment processing services through Stripe, you
          agree to provide Pokopala accurate and complete information about you
          and your business, and you authorize Pokopala to share it and
          transaction information related to your use of the payment processing
          services provided by Stripe.
        </Text>
      </View>
    </PageScroll>
  );
};

export default TOSPage;
