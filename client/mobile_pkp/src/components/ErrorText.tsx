import React from 'react';
import {HelperText, Text, useTheme} from 'react-native-paper';
import STYLES from '../styles';

type ErrorTextProps = {
  error: string;
  visible: boolean;
};

const ErrorText = ({error, visible}: ErrorTextProps) => {
  const theme = useTheme();
  return (
    visible && (
      <HelperText
        style={[STYLES.center, STYLES.row]}
        padding="normal"
        type="error"
        visible={visible}>
        <Text variant="titleMedium" style={[{color: theme.colors.error}]}>
          {error}
        </Text>
      </HelperText>
    )
  );
};

export default ErrorText;
