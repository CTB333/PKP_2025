import {View, Text} from 'react-native';
import React from 'react';

type AppIconName = '';

type AppIconProps = {
  name: AppIconName;
};

const AppIcon = ({}: AppIconProps) => {
  return (
    <View>
      <Text>AppIcon</Text>
    </View>
  );
};

export default AppIcon;
