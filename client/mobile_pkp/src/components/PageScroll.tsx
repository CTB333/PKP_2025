import {KeyboardAvoidingView, RefreshControl, ScrollView} from 'react-native';
import React, {ReactNode, Ref, RefObject} from 'react';
import {useTheme} from 'react-native-paper';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import STYLES from '../styles';
import SnackBar from './SnackBar';
import {Platform} from 'react-native';

type PageScrollProps = {
  scrollRef?: RefObject<ScrollView | null>;
  padding?: boolean;
  children?: ReactNode;
  outside?: ReactNode;
  topComponent?: ReactNode;
  onRefresh?: () => void;
};

const PageScroll = ({
  scrollRef,
  padding = true,
  children,
  outside,
  topComponent,
  onRefresh,
}: PageScrollProps) => {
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
      {topComponent}
      <ScrollView
        ref={scrollRef}
        refreshControl={
          onRefresh ? (
            <RefreshControl refreshing={false} onRefresh={onRefresh} />
          ) : undefined
        }
        scrollIndicatorInsets={{right: 1}}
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
                  ? insets.bottom + 200
                  : insets.bottom + 40,
              },
              default: {},
            }),
          },
        ]}>
        {children}
      </ScrollView>
      {outside}
    </KeyboardAvoidingView>
  );
};

export default PageScroll;
