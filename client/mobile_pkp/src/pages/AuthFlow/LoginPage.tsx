import React from 'react';
import useLoginState from '../../hooks/utils/useLoginState';
import {TextInput, useTheme} from 'react-native-paper';
import Page from '../../components/Page';
import Spacing from '../../components/Spacing';
import useLogin from '../../hooks/pages/useLogin';
import {LoginScreenProps} from '../../navigation/TypesScreens';
import AuthButtons from '../../components/buttons/AuthButtons';
import ErrorText from '../../components/ErrorText';
import useHeader from '../../hooks/components/useHeader';
import {PageNames} from '../../navigation/PageNames';

const LoginPage = ({navigation}: LoginScreenProps) => {
  const theme = useTheme();
  const {email, setEmail, password, setPassword} = useLoginState();
  const {login, loading, error, clearErr} = useLogin({email, password}, () =>
    navigation.reset({
      routes: [
        {
          name: 'App',
        },
      ],
    }),
  );

  useHeader({
    pageName: PageNames.Login,
    subTitle: '',
    title: 'Login',
  });

  const toSignUp = () =>
    navigation.reset({
      routes: [
        {
          name: 'SignUp',
        },
      ],
    });

  return (
    <Page>
      <>
        <TextInput
          autoCapitalize="none"
          mode="outlined"
          label={'Email'}
          value={email}
          onChangeText={setEmail}
          right={<TextInput.Icon icon={'email'} />}
        />
        <Spacing vertical={10} />
        <TextInput
          autoCapitalize="none"
          secureTextEntry
          mode="outlined"
          label={'Password'}
          value={password}
          onChangeText={setPassword}
          right={<TextInput.Icon icon={'lock'} />}
        />
        <ErrorText error={error} visible={error.length !== 0} />
      </>

      <AuthButtons
        loading={loading}
        top={{title: 'Login', icon: 'login', onPress: login}}
        bottom={{title: 'Sign Up', onPress: toSignUp}}
      />
    </Page>
  );
};

export default LoginPage;
