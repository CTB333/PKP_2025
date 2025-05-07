import {View} from 'react-native';
import React from 'react';
import STYLES from '../../styles';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {Text, useTheme} from 'react-native-paper';
import Spacing from '../Spacing';
import Button, {ButtonType} from '../buttons/Button';
import BottomSheetView from './BottomSheetView';

type CameraButtonSheetProps = {
  onOpenCamera: () => void;
  onOpenLibrary: () => void;
  onClose: () => void;
  onClear?: () => void;
  onCrop?: () => void;
};

const CameraButtonSheet = ({
  onOpenCamera,
  onOpenLibrary,
  onClose,
  onClear,
  onCrop,
}: CameraButtonSheetProps) => {
  const {bottom} = useSafeAreaInsets();
  const theme = useTheme();
  return (
    <BottomSheetView>
      <Button
        text="Open Camera"
        type={ButtonType.Primary}
        icon={'camera'}
        onPress={onOpenCamera}
      />
      <Spacing vertical={15} />

      <Button
        text="Open Library"
        type={ButtonType.Primary}
        icon={'image'}
        onPress={onOpenLibrary}
      />
      <Spacing vertical={15} />

      {onCrop && (
        <>
          <Button
            text="Crop Photo"
            type={ButtonType.Secondary}
            icon={'crop'}
            onPress={onCrop}
          />
          <Spacing vertical={15} />
        </>
      )}

      {onClear && (
        <>
          <Button
            text="Clear Photo"
            type={ButtonType.Secondary}
            icon={'trash-can'}
            onPress={onClear}
          />
          <Spacing vertical={15} />
        </>
      )}

      <Button
        text="Close"
        type={ButtonType.Error}
        icon={'cancel'}
        onPress={onClose}
      />
    </BottomSheetView>
  );
};

export default CameraButtonSheet;
