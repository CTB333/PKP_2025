import {View} from 'react-native';
import React, {useEffect, useState} from 'react';
import {Button, Dialog, Portal, Text, useTheme} from 'react-native-paper';
import STYLES from '../styles';

type ErrorDialogProps = {
  errorTitle?: string;
  error: string;
  setError: (val: string) => void;
};

const ErrorDialog = ({errorTitle, error, setError}: ErrorDialogProps) => {
  const theme = useTheme();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (error.length === 0) hideDialog();
    else showDialog();
  }, [error]);

  const showDialog = () => setVisible(true);

  const hideDialog = () => {
    setError('');
    setVisible(false);
  };

  return (
    <Portal>
      <Dialog
        onDismiss={hideDialog}
        style={[STYLES.center, {backgroundColor: theme.colors.background}]}
        visible={visible}>
        <Dialog.Title style={[STYLES.center]}>
          <Text
            style={[STYLES.center, {fontWeight: 'bold', textAlign: 'center'}]}
            variant="headlineMedium">
            {errorTitle ?? 'Error'}
          </Text>
        </Dialog.Title>
        <Dialog.Content>
          <Text
            style={[
              STYLES.center,
              {textAlign: 'center', color: theme.colors.error},
            ]}
            variant="titleMedium">
            {error}
          </Text>
        </Dialog.Content>
        <Dialog.Actions>
          <Button onPress={hideDialog}>
            <Text
              style={[
                {
                  color: theme.colors.primary,
                  fontWeight: 'bold',
                },
              ]}
              variant="titleMedium">
              Dismiss
            </Text>
          </Button>
        </Dialog.Actions>
      </Dialog>
    </Portal>
  );
};

export default ErrorDialog;
