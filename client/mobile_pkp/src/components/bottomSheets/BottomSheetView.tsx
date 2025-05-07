import React, {ReactNode} from 'react';
import {View} from 'react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import STYLES from '../../styles';

type BottomSheetViewProps = {
  children?: ReactNode;
};

const BottomSheetView = ({children}: BottomSheetViewProps) => {
  const {bottom} = useSafeAreaInsets();
  return (
    <View
      style={[
        STYLES.flex1,
        STYLES.center,
        {
          justifyContent: 'flex-start',
          paddingBottom: bottom,
          paddingHorizontal: 20,
          paddingTop: 10,
        },
      ]}>
      {children}
    </View>
  );
};

export default BottomSheetView;
