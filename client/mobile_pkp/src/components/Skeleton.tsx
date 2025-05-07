import {View, Text} from 'react-native';
import React, {ReactNode} from 'react';
import {Skeleton as RNSkeleton} from 'react-native-skeletons';
import {useTheme} from 'react-native-paper';

type SkeletonProps = {
  lines?: number;
  children?: ReactNode;
  loading?: boolean;
};

const Skeleton = ({lines = 1, loading, children}: SkeletonProps) => {
  const theme = useTheme();

  return loading ? (
    <RNSkeleton
      color={theme.colors.secondary + '50'}
      borderRadius={theme.roundness * 2}
      width={'100%'}
      height={'100%'}
      count={lines}
    />
  ) : (
    children
  );
};

export default Skeleton;
