import React, {Component, Ref} from 'react';
import {Portal, useTheme} from 'react-native-paper';
import {Asset} from '../../interfaces/asset';
import {View} from 'react-native';
import {CropView} from 'react-native-image-crop-tools';
import toString from '../../utils/toString';
import STYLES from '../../styles';
import IconButton from '../buttons/IconButton';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {ExtendModalTemplateProps} from './ModalTemplate';

type CropImageModalProps = ExtendModalTemplateProps & {
  isVisible: boolean;
  cropRef: Ref<CropView>;
  uri?: string;
  onCropImage: (res: {width: number; height: number; uri: string}) => void;
  saveCropImage: () => void;
};

const CropImageModal = ({
  isVisible,
  onDismiss,
  cropRef,
  uri,
  onCropImage,
  saveCropImage,
}: CropImageModalProps) => {
  const {top, left, right} = useSafeAreaInsets();
  const theme = useTheme();

  if (!isVisible || !uri) return null;
  return (
    <Portal>
      <View style={[STYLES.flex1, STYLES.relative]}>
        <View
          style={[
            STYLES.row,
            STYLES.space,
            STYLES.absolute,
            {top: top + 10, left: left + 10, right: right + 10, zIndex: 10},
          ]}>
          <IconButton icon={'arrow-left'} onPress={onDismiss} />
          <IconButton
            bgcolor={theme.colors.primary}
            color={theme.colors.background}
            icon={'check'}
            onPress={saveCropImage}
          />
        </View>

        <CropView
          style={[{flex: 1}]}
          ref={cropRef}
          sourceUrl={uri}
          aspectRatio={{width: 16, height: 9}}
          onImageCrop={onCropImage}
        />
      </View>
    </Portal>
  );
};

export default CropImageModal;
