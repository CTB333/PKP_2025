import React from 'react';
import {View} from 'react-native';
import CONSTANTS from '../constants/Constants';
import STYLES, {ScreenHeight} from '../styles';
import PageScroll from './PageScroll';
import Spacing from './Spacing';
import {ActivityIndicator, Text, useTheme} from 'react-native-paper';
import Skeleton from './Skeleton';

type EventLoadingProps = {
  loading: boolean;
  imageSkeleton?: boolean;
  errorText?: string;
};

const EventLoading = ({
  loading,
  imageSkeleton,
  errorText = 'The event you are looking for could not be found',
}: EventLoadingProps) => {
  const theme = useTheme();
  return (
    <PageScroll>
      {imageSkeleton && (
        <View
          style={[
            {
              height: CONSTANTS.imageHeight * 1.1,
              width: '100%',
              backgroundColor: loading ? undefined : theme.colors.secondary,
              borderRadius: theme.roundness * 2,
              overflow: 'hidden',
            },
          ]}>
          <Skeleton loading={true}></Skeleton>
        </View>
      )}

      {imageSkeleton && <Spacing vertical={100} />}

      <View
        style={
          !imageSkeleton ? [STYLES.center, {minHeight: ScreenHeight - 200}] : []
        }>
        {loading ? (
          <ActivityIndicator
            animating
            color={theme.colors.primary}
            size={'large'}
          />
        ) : (
          <View style={[STYLES.center]}>
            <Text variant="titleLarge">Something went wrong...</Text>
            <Text variant="titleLarge">{errorText}</Text>
          </View>
        )}
      </View>
    </PageScroll>
  );
};

export default EventLoading;
