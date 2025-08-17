import {View} from 'react-native';
import React from 'react';
import useSignUpState from '../../hooks/utils/useSignUpState';
import {TextInput} from 'react-native-paper';
import Spacing from '../../components/Spacing';
import AuthButtons from '../../components/buttons/AuthButtons';
import {SignUpScreenProps} from '../../navigation/TypesScreens';
import ErrorText from '../../components/ErrorText';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import PageScroll from '../../components/PageScroll';
import useSignUp from '../../hooks/pages/useSignUp';
import DateInput from '../../components/inputs/DateInput';
import useHeader from '../../hooks/components/useHeader';
import {PageNames} from '../../navigation/PageNames';

const SignUpPage = ({navigation}: SignUpScreenProps) => {
  const {bottom, left, right} = useSafeAreaInsets();

  const state = useSignUpState();
  const {
    firstName,
    setFirstName,
    lastName,
    setLastName,
    userName,
    setUserName,
    email,
    setEmail,
    phone,
    setPhone,
    password,
    setPassword,
    rePassword,
    setRePassword,
    dob,
    setDob,

    isTestData,
    test_createFakeData,
    clearState,
  } = state;

  const {signUp, loading, error} = useSignUp(
    {
      firstName,
      lastName,
      userName,
      email,
      phone,
      password,
      rePassword,
      dob,
    },
    () => {
      navigation.reset({
        routes: [
          {
            name: 'App',
          },
        ],
      });
    },
  );

  useHeader({
    pageName: PageNames.SignUp,
    title: 'Sign Up',
    subTitle: '',
    rightIcons: [
      {
        icon: 'test-tube',
        onPress: isTestData ? clearState : test_createFakeData,
      },
    ],
    deps: [isTestData],
  });

  const toLogin = () =>
    navigation.reset({
      routes: [
        {
          name: 'Login',
        },
      ],
    });

  return (
    <PageScroll
      outside={
        <View
          style={{
            paddingBottom: bottom,
            paddingLeft: left + 20,
            paddingRight: right + 20,
          }}>
          <AuthButtons
            pushDown={false}
            loading={loading}
            top={{title: 'Sign Up', icon: 'login', onPress: signUp}}
            bottom={{title: 'Login', onPress: toLogin}}
          />
        </View>
      }>
      <>
        <TextInput
          autoCapitalize="none"
          keyboardType="email-address"
          mode="outlined"
          label={'Email'}
          value={email}
          onChangeText={setEmail}
          right={<TextInput.Icon icon={'email'} />}
        />
        <Spacing vertical={10} />
        <TextInput
          autoCapitalize="none"
          mode="outlined"
          label={'Username'}
          value={userName}
          onChangeText={setUserName}
          right={<TextInput.Icon icon={'account'} />}
        />
        <Spacing vertical={10} />
        <TextInput
          mode="outlined"
          label={'First Name'}
          value={firstName}
          onChangeText={setFirstName}
          right={<TextInput.Icon icon={'account'} />}
        />
        <Spacing vertical={10} />
        <TextInput
          mode="outlined"
          label={'Last Name'}
          value={lastName}
          onChangeText={setLastName}
          right={<TextInput.Icon icon={'account'} />}
        />
        <Spacing vertical={10} />
        <TextInput
          autoCapitalize="none"
          mode="outlined"
          keyboardType="phone-pad"
          label={'Phone'}
          value={phone}
          onChangeText={setPhone}
          right={<TextInput.Icon icon={'phone'} />}
        />
        <Spacing vertical={10} />
        <DateInput
          value={dob}
          setValue={setDob}
          label="D.O.B"
          type="date"
          rightIcon={<TextInput.Icon icon={'cake'} />}
        />
        <Spacing vertical={10} />
        <TextInput
          autoCapitalize="none"
          mode="outlined"
          secureTextEntry
          label={'Password'}
          value={password}
          onChangeText={setPassword}
          right={<TextInput.Icon icon={'lock'} />}
        />
        <Spacing vertical={10} />
        <TextInput
          autoCapitalize="none"
          mode="outlined"
          secureTextEntry
          label={'Repeat Password'}
          value={rePassword}
          onChangeText={setRePassword}
          right={<TextInput.Icon icon={'lock'} />}
        />
        <Spacing vertical={10} />
      </>

      <ErrorText error={error} visible={error.length !== 0} />

      <Spacing vertical={25} />
    </PageScroll>
  );
};

export default SignUpPage;
