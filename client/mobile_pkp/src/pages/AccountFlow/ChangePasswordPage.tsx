import React from 'react';
import Page from '../../components/Page';
import useHeader from '../../hooks/components/useHeader';
import Input from '../../components/inputs/Input';
import useChangePasswordPage from '../../hooks/pages/useChangePasswordPage';
import Spacing from '../../components/Spacing';
import PageScroll from '../../components/PageScroll';
import {ChangePasswordScreenProps} from '../../navigation/TypesScreens';
import PageScrollOutsideView from '../../components/PageScrollOutsideView';
import {TextInput} from 'react-native-paper';
import {PageNames} from '../../navigation/PageNames';
import Button from '../../components/buttons/Button';

const ChangePasswordPage = ({navigation}: ChangePasswordScreenProps) => {
  const {
    oldPassword,
    newPassword,
    repeatPassword,
    oldPasswordValid,
    canSubmit,
    loading,

    oldPasswordHidden,
    newPasswordHidden,
    repeatPasswordHidden,

    setOldPasswordHidden,
    setNewPasswordHidden,
    setRepeatPasswordHidden,

    setOldPassword,
    setNewPassword,
    setRepeatPassword,

    submitNewPassword,
  } = useChangePasswordPage({
    onSuccess: () => navigation.goBack(),
  });

  useHeader({
    pageName: PageNames.ChangePassword,
    title: 'Change Password',
    leftIcons: [
      {
        icon: 'arrow-left',
        onPress: () => navigation.goBack(),
      },
    ],
  });

  return (
    <PageScroll
      outside={
        <PageScrollOutsideView>
          <Button
            disabled={!canSubmit || loading}
            disabledStyle
            loading={loading}
            onPress={submitNewPassword}
            text="Update Password"
          />
        </PageScrollOutsideView>
      }>
      <Input
        value={oldPassword}
        setValue={setOldPassword}
        placeHolder="Old password"
        secure={oldPasswordHidden}
        right={
          <TextInput.Icon
            onPress={setOldPasswordHidden}
            icon={oldPasswordHidden ? 'eye-off' : 'eye'}
          />
        }
      />
      <Spacing vertical={15} />
      <Input
        value={newPassword}
        setValue={setNewPassword}
        placeHolder="New password"
        hidden={!oldPasswordValid}
        secure={newPasswordHidden}
        right={
          <TextInput.Icon
            onPress={setNewPasswordHidden}
            icon={newPasswordHidden ? 'eye-off' : 'eye'}
          />
        }
      />
      <Spacing vertical={15} />
      <Input
        value={repeatPassword}
        setValue={setRepeatPassword}
        placeHolder="Repeat password"
        hidden={!oldPasswordValid}
        secure={repeatPasswordHidden}
        right={
          <TextInput.Icon
            onPress={setRepeatPasswordHidden}
            icon={repeatPasswordHidden ? 'eye-off' : 'eye'}
          />
        }
      />
    </PageScroll>
  );
};

export default ChangePasswordPage;
