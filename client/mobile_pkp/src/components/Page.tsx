import {View, KeyboardAvoidingView} from 'react-native';
import React, {ReactNode} from 'react';
import {useTheme} from 'react-native-paper';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import STYLES from '../styles';
import SnackBar from './SnackBar';
import {Platform} from 'react-native';

type PageProps = {
  padding?: boolean;
  children?: ReactNode;
  outside?: ReactNode;
};

const Page = ({padding = true, children, outside}: PageProps) => {
  const theme = useTheme();
  const insets = useSafeAreaInsets();

  return (
    <KeyboardAvoidingView
      behavior="padding"
      enabled
      keyboardVerticalOffset={50}
      style={{
        flex: 1,
        backgroundColor: theme.colors.background,
        position: 'relative',
      }}>
      <SnackBar />
      <View
        style={[
          STYLES.relative,
          {
            flex: 1,
            padding: padding ? 20 : undefined,
            paddingBottom: padding ? insets.bottom + 20 : insets.bottom,
            ...Platform.select({
              android: {
                paddingHorizontal: padding ? 35 : undefined,
                paddingBottom: padding
                  ? insets.bottom + 40
                  : insets.bottom + 20,
              },
              default: {},
            }),
          },
        ]}>
        {children}
      </View>
      {outside}
    </KeyboardAvoidingView>
  );
};

export default Page;
