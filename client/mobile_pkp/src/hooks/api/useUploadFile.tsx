import {View, Text} from 'react-native';
import React from 'react';
import useLoadingError from '../utils/useLoadingError';
import CONSTANTS from '../../constants/Constants';
import toString from '../../utils/toString';
import {Asset} from '../../interfaces/asset';
import FetchUtils from '../../utils/fetch';

const useUploadFile = () => {
  const {loading, setLoading, error, setError} = useLoadingError();

  const upload = async (asset: Asset) => {
    try {
      const formData = new FormData();
      formData.append('asset', asset);

      const response = await fetch(
        CONSTANTS.serverUrl + `/upload`,
        FetchUtils.postForm(formData),
      );
      const data = await response.json();

      if (!data.success) throw new Error(data.error);

      return data.uri as string;
    } catch (err: any) {
      console.log(`Upload Error: ${err.message}`);
      return undefined;
    }
  };

  return {upload};
};

export default useUploadFile;
