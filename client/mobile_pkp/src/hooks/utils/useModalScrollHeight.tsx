import React, {useState} from 'react';
import {LayoutChangeEvent} from 'react-native';

const useModalScrollHeight = () => {
  const [listHeight, setListHeight] = useState(1000);

  const onLayout = ({
    nativeEvent: {
      layout: {height},
    },
  }: LayoutChangeEvent) => {
    setListHeight(height);
  };

  const height = Math.min(250, listHeight);

  return {
    height,
    onLayout,
  };
};

export default useModalScrollHeight;
