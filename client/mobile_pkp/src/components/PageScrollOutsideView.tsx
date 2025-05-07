import React, {PropsWithChildren} from 'react';
import {View} from 'react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';

type PageScrollOutsideViewProps = PropsWithChildren<{}>;

const PageScrollOutsideView = ({children}: PageScrollOutsideViewProps) => {
  const {bottom, left, right} = useSafeAreaInsets();

  return (
    <View
      style={{
        paddingBottom: bottom,
        paddingLeft: left + 20,
        paddingRight: right + 20,
      }}>
      {children}
    </View>
  );
};

export default PageScrollOutsideView;
