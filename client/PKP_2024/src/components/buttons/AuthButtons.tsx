import {Keyboard, View} from 'react-native';
import React from 'react';
import {Button, Text, useTheme} from 'react-native-paper';
import Spacing from '../Spacing';
import STYLES from '../../styles';

type AuthButton = {
  title: string;
  icon?: string;
  onPress: () => void;
};

type AuthButtonsProps = {
  top: AuthButton;
  bottom: AuthButton;
  loading: boolean;
  pushDown?: boolean;
};

const AuthButtons = ({
  top,
  bottom,
  loading,
  pushDown = true,
}: AuthButtonsProps) => {
  const theme = useTheme();

  const visible = Keyboard.isVisible();

  return (
    <View style={[pushDown ? STYLES.flex1 : null]}>
      {pushDown ? <View style={{flex: 1}} /> : null}

      <>
        <Button
          loading={loading}
          onPress={top.onPress}
          mode="contained"
          icon={top.icon}>
          {top.title}
        </Button>
        <Spacing vertical={5} />
        <Text
          style={{textAlign: 'center', color: theme.colors.secondary}}
          variant="titleSmall">
          or
        </Text>
        <Spacing vertical={5} />
        <Button onPress={bottom.onPress} mode="outlined">
          {bottom.title}
        </Button>
      </>

      {/* {visible ? <Spacing vertical={100} /> : null} */}
    </View>
  );
};

export default AuthButtons;
