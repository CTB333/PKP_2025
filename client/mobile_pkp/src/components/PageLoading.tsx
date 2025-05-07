import React, {useEffect} from 'react';
import Page from './Page';
import {View} from 'react-native';
import STYLES from '../styles';
import {ActivityIndicator, useTheme} from 'react-native-paper';
import useTimeoutEffect from '../hooks/utils/useTimeoutEffect';

type PageLoadingProps = {
  goBack?: () => void;
};

const PageLoading = ({goBack}: PageLoadingProps) => {
  const theme = useTheme();

  useTimeoutEffect(
    () => {
      if (goBack) goBack();
    },
    [],
    500,
  );

  return (
    <Page>
      <View style={[STYLES.center, STYLES.flex1]}>
        <ActivityIndicator color={theme.colors.primary} size={'large'} />
      </View>
    </Page>
  );
};

export default PageLoading;
