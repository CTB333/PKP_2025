import React, {useCallback, useEffect, useRef, useState} from 'react';
import {
  ImagePickerResponse,
  launchCamera,
  launchImageLibrary,
} from 'react-native-image-picker';
import CameraButtonSheet from '../../components/bottomSheets/CameraButtonSheet';
import {useAssetStore} from '../../stores/useAssetStore';
import useLoadingError from '../utils/useLoadingError';
import {useBottomSheet} from '../../context/BottomSheetProvider';
import toString from '../../utils/toString';
import {useModalState} from '../utils/useModalState';
import {CropView} from 'react-native-image-crop-tools';
import RNFetchBlob from 'rn-fetch-blob';
import {Asset} from '../../interfaces/asset';
import Log from '../../utils/log';

const useCameraButtonSheet = () => {
  const cropRef = useRef<CropView>(null);

  const {
    isOpen,
    setSnapPoints,
    setComponent,
    open: openSheet,
    close,
  } = useBottomSheet();

  const {error, setError} = useLoadingError();
  const {
    asset,
    setAsset,
    cropAsset,
    setCropAsset,
    uploadedAsset,
    uploadedAssetCrop,
    clearAsset: _clearAsset,
  } = useAssetStore();

  const {
    isModalOpen: showCropModal,
    openModal: openCropModal,
    closeModal: closeCropModal,
  } = useModalState();

  const [downloadPath, setDownloadPath] = useState<string | undefined>(
    undefined,
  );
  const [cropIsUploaded, setCropIsUploaded] = useState(false);

  const uri = useCallback(
    (asset?: Asset, uploadedAsset?: string) => {
      if (asset) {
        return cropIsUploaded ? asset.uri : cropAsset?.uri ?? asset.uri;
      }

      if (uploadedAsset) {
        return cropIsUploaded ? cropAsset?.uri ?? uploadedAsset : uploadedAsset;
      }

      return undefined;
    },
    [cropIsUploaded],
  )(asset, uploadedAsset);

  asset
    ? !cropIsUploaded
      ? cropAsset
        ? cropAsset.uri
        : asset.uri
      : asset.uri
    : cropIsUploaded
    ? cropAsset
      ? cropAsset.uri
      : uploadedAsset
    : uploadedAsset;

  const Component = () =>
    asset || uploadedAsset ? (
      <CameraButtonSheet
        onOpenCamera={getCameraPicture}
        onOpenLibrary={getLibraryPicture}
        onClose={close}
        onClear={clearAsset}
        onCrop={openCropModal}
      />
    ) : (
      <CameraButtonSheet
        onOpenCamera={getCameraPicture}
        onOpenLibrary={getLibraryPicture}
        onClose={close}
      />
    );

  useEffect(() => {
    setSnapPoints([asset || uploadedAsset ? '45%' : '30%']);
    setComponent(<Component />);
  }, [toString(asset), uploadedAsset]);

  useEffect(() => {
    serverImageToBase64();
  }, []);

  const saveCropImage = () => {
    if ((!asset && !uploadedAsset) || !cropRef.current) return;

    cropRef.current.saveImage(true, 90);
  };

  const onCropImage = ({
    width,
    height,
    uri,
  }: {
    width: number;
    height: number;
    uri: string;
  }) => {
    if (!asset && !uploadedAsset) return;
    const newAsset: Asset = {
      width,
      height,
      uri,
      name: '',
      type: '',
    };

    if (asset) {
      newAsset.name = asset.name;
      newAsset.type = asset.type;
    }

    if (!asset && uploadedAsset) {
      const nameAndType = uploadedAsset.substring(
        uploadedAsset.lastIndexOf('/') + 1,
      );
      const split = nameAndType.split('.');
      newAsset.name = split[0];
      newAsset.type = split[1];
    }

    setCropAsset(newAsset);
    closeCropModal();
    setCropIsUploaded(!asset && uploadedAsset ? true : false);
  };

  const serverImageToBase64 = async () => {
    if (!uploadedAsset) return;
    if (downloadPath) return;

    const androidImagePath = `${
      RNFetchBlob.fs.dirs.PictureDir
    }${uploadedAsset.substring(uploadedAsset.lastIndexOf('/'))}`;

    const res = await RNFetchBlob.config({
      fileCache: true,
      path: androidImagePath,
      addAndroidDownloads: {
        // Related to the Android only
        useDownloadManager: true,
        notification: true,
        path: androidImagePath,
        description: 'Image',
      },
    }).fetch('GET', uploadedAsset);

    setDownloadPath(`file://${res.path()}`);
  };

  const isValidPicture = (response: ImagePickerResponse) => {
    if (response.didCancel) return false;

    if (response.errorMessage) return setError(response.errorMessage);

    if (!response.assets || response.assets.length < 1)
      return setError(`Internal error selecting image, please try again`);

    const {uri, type, fileName, height, width} = response.assets[0];

    if (!uri || !type || !fileName || !height || !width)
      return setError(`This picture could not be found please choose another`);

    return true;
  };

  const getCameraPicture = async () => {
    Log.log(`Opening Camera`);
    const response = await launchCamera({
      mediaType: 'photo',
      includeBase64: false,
      presentationStyle: 'fullScreen',
      cameraType: 'back',
    });

    Log.log(`Camera Opened`);

    if (!isValidPicture(response)) return;

    const {uri, type, fileName, height, width} = response.assets![0];

    setAsset({
      uri: uri!,
      type: type!,
      name: fileName!,
      height: height!,
      width: width!,
    });
    close();
  };

  const getLibraryPicture = async () => {
    const response = await launchImageLibrary({
      mediaType: 'photo',
      includeBase64: false,
      selectionLimit: 1,
      presentationStyle: 'fullScreen',
    });

    if (!isValidPicture(response)) return;

    const {uri, type, fileName, height, width} = response.assets![0];

    setAsset({
      uri: uri!,
      type: type!,
      name: fileName!,
      height: height!,
      width: width!,
    });
    close();
  };

  const open = () => {
    openSheet(0);
  };

  const clearAsset = () => {
    _clearAsset();
    close();
  };

  return {
    error,
    uri,
    asset,
    cropAsset,
    uploadedAsset,
    uploadedAssetCrop,
    downloadPath,
    clearAsset,

    isOpen,
    close,
    open,

    cropRef,
    showCropModal,
    onCropImage,
    closeCropModal,
    saveCropImage,
  };
};

export default useCameraButtonSheet;
