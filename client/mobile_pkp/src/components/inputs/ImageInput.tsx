import {View, Text, Image} from 'react-native';
import React, {forwardRef, useImperativeHandle} from 'react';
import PressableImage from '../PressableImage';
import {Icon, useTheme} from 'react-native-paper';
import STYLES from '../../styles';
import useCameraButtonSheet from '../../hooks/components/useCameraButtonSheet';
import CropImageModal from '../modals/CropImageModal';

export type ImageInputRefHandle = {
  closeSheet: () => void;
};

const ImageInput = forwardRef<ImageInputRefHandle, {}>((props, ref) => {
  const theme = useTheme();
  const {
    asset,
    uri,
    uploadedAsset,
    uploadedAssetCrop,
    downloadPath,

    isOpen,
    close,
    open,

    cropRef,
    showCropModal,
    onCropImage,
    closeCropModal,
    saveCropImage,
  } = useCameraButtonSheet();

  useImperativeHandle(ref, () => ({
    closeSheet: close,
  }));

  return (
    <>
      <PressableImage
        onPress={isOpen ? close : open}
        elevated={asset !== undefined}>
        {uri ? (
          <Image style={[STYLES.width, STYLES.height]} source={{uri}} />
        ) : (
          <Icon
            color={theme.colors.background}
            size={theme.fonts.displayMedium.fontSize}
            source={'camera'}
          />
        )}
      </PressableImage>
      <CropImageModal
        cropRef={cropRef}
        uri={asset?.uri ?? downloadPath}
        isVisible={showCropModal}
        saveCropImage={saveCropImage}
        onCropImage={onCropImage}
        onDismiss={closeCropModal}
      />
    </>
  );
});

export default ImageInput;
