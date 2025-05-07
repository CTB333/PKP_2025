import {create} from 'zustand';
import {Asset} from '../interfaces/asset';

type AssetStoreState = {
  asset?: Asset;
  cropAsset?: Asset;
  uploadedAsset?: string;
  uploadedAssetCrop?: string;
};

type AssetStore = AssetStoreState & {
  setAsset: (v: Asset) => void;
  setCropAsset: (v: Asset) => void;
  setUploadedAsset: (v?: string) => void;
  setUploadedAssetCrop: (v?: string) => void;
  clearAsset: () => void;
  clearAll: () => void;
};

export const useAssetStore = create<AssetStore>()(set => ({
  asset: undefined,
  cropAsset: undefined,
  uploadedAsset: undefined,
  uploadedAssetCrop: undefined,

  setAsset: asset => set(state => ({asset})),
  setCropAsset: asset => set(state => ({cropAsset: asset})),
  setUploadedAsset: asset => set(state => ({uploadedAsset: asset})),
  setUploadedAssetCrop: asset => set(state => ({uploadedAssetCrop: asset})),
  clearAsset: () => set(state => ({asset: undefined, cropAsset: undefined})),
  clearAll: () =>
    set(state => ({
      asset: undefined,
      cropAsset: undefined,
      uploadedAsset: undefined,
    })),
}));
