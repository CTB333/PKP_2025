import {View} from 'react-native';
import React, {useEffect} from 'react';
import {Snackbar, useTheme, Text} from 'react-native-paper';
import STYLES from '../styles';
import {SnackBarType, useSnackBarStore} from '../stores/useSnackBarStore';
import toString from '../utils/toString';
import {useShallow} from 'zustand/shallow';

type SnackBarProps = {
  // bottomSpace?: number;
};

// bottomSpace = 75,
const SnackBar = ({}: SnackBarProps) => {
  const theme = useTheme();
  const {snackBar, close} = useSnackBarStore(
    useShallow(state => ({snackBar: state.snackBar, close: state.close})),
  );

  let backgroundColor = theme.colors.background;
  let color = theme.colors.secondary;

  switch (snackBar.type) {
    case SnackBarType.Error:
      backgroundColor = theme.colors.error;
      color = theme.colors.background;
      break;

    case SnackBarType.Success:
      backgroundColor = theme.colors.primary;
      color = theme.colors.background;
      break;

    default:
      break;
  }

  return (
    <Snackbar
      elevation={5}
      style={[
        {
          backgroundColor,
        },
      ]}
      wrapperStyle={[
        STYLES.absolute,
        {
          top: 0,
          zIndex: 10,
        },
      ]}
      visible={snackBar.isOpen}
      duration={snackBar.duration}
      onDismiss={close}>
      <Text variant="titleLarge" style={[{color}]}>
        {snackBar.msg}
      </Text>
    </Snackbar>
  );
};

export default SnackBar;
