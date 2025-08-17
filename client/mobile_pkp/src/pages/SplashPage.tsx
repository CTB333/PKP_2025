import {Image, View} from 'react-native';
import React, {useEffect} from 'react';
import {SplashScreenProps} from '../navigation/TypesScreens';
import useAutoLogin from '../hooks/api/useAutoLogin';
import STYLES from '../styles';
import {Text, useTheme} from 'react-native-paper';
import {Logo} from '../images';

const SplashPage = ({navigation}: SplashScreenProps) => {
  const {user, loading} = useAutoLogin({navigate: () => toApp()});
  const theme = useTheme();

  useEffect(() => {
    const timeout = setTimeout(() => {
      if (user) toApp();
      else toLogin();
    }, 5000);
    return () => {
      clearTimeout(timeout);
    };
  }, [loading]);

  const toLogin = () =>
    navigation.reset({
      routes: [{name: 'Login'}],
    });
  const toApp = () =>
    navigation.reset({
      routes: [{name: 'App'}],
    });

  return (
    <View
      style={[
        STYLES.flex1,
        STYLES.center,
        {backgroundColor: theme.colors.primary},
      ]}>
      <View style={[STYLES.center]}>
        <Image source={Logo} style={[{width: 200, height: 200}]} />
        <Text
          variant="displayLarge"
          style={[{fontWeight: 'bold', color: theme.colors.background}]}>
          Pokopala
        </Text>
      </View>
    </View>
  );
};

export default SplashPage;
