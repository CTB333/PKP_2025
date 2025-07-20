import React, {ReactElement, useRef, useState} from 'react';
import {LayoutChangeEvent, LayoutRectangle} from 'react-native';

export const useDims = () => {
  const [dims, setDims] = useState<LayoutRectangle>({
    height: 0,
    width: 0,
    x: 0,
    y: 0,
  });

  const onLayout = ({nativeEvent: {layout}}: LayoutChangeEvent) => {
    setDims(layout);
  };

  return {
    dims,
    onLayout,
  };
};
