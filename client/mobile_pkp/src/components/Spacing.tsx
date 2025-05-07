import {View, Text} from 'react-native';
import React from 'react';

type SpacingProps = {
  vertical?: number;
  horizontal?: number;
};

const Spacing = ({vertical = 0, horizontal = 0}: SpacingProps) => {
  return (
    <View
      style={{
        marginBottom: vertical,
        marginRight: horizontal,
      }}
    />
  );
};

export default Spacing;
