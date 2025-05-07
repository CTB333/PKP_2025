import {useEffect, useRef, useState} from 'react';
import {IAddress} from '../../interfaces/address';
import FetchUtils from '../../utils/fetch';
import CONSTANTS from '../../constants/Constants';
import toString, {addressToString} from '../../utils/toString';
import useLoadingError from '../utils/useLoadingError';
import useErrorSnackBar from '../snackbar/useErrorSnackBar';

type UseAutoComplete = {
  value?: IAddress;
  setValue: (v?: IAddress) => void;
};

const useAutoComplete = ({value, setValue}: UseAutoComplete) => {
  const requestCount = useRef(0);

  const [potentialAddress, setPotentialAddress] = useState<IAddress[]>([]);
  const [autoVal, setAutoVal] = useState('');

  const {loading, setLoading, error, setError, clear} = useLoadingError();
  useErrorSnackBar({error, clear});

  useEffect(() => {
    getPotentialAddresses();
  }, [autoVal]);

  const syncValueAndAutoVal = () => {
    if (!value) return;
    if (autoVal.length !== 0) return;

    console.log(`Setting Auto Val`);
    setAutoVal(addressToString(value));
  };

  const getPotentialAddresses = async () => {
    if (autoVal.length === 0) {
      setPotentialAddress([]);
      return;
    }
    requestCount.current += 1;

    const data = {
      address: autoVal,
      requestCount: requestCount.current,
    };

    setLoading(true);

    try {
      const res = await fetch(CONSTANTS.serverUrl + `/address/autocomplete`, {
        ...FetchUtils.postBody(data),
      });
      const json = await res.json();

      if (json.requestCount !== requestCount.current) return;

      if (json.error) {
        setError && setError(json.error);
        return;
      }

      setLoading(false);
      setPotentialAddress(json.addresses);
    } catch (err: any) {
      console.log(`Error: ${err.message}`);
      setLoading(false);
      setError('Internal error getting potential addresses');
    }
  };

  const selectAddress = (addressString: string) => {
    const address = potentialAddress.find(
      v => addressToString(v) === addressString,
    );
    setValue(address);
    setAutoVal(addressToString(address));
  };

  return {
    autoVal,
    setAutoVal,
    potentialAddress,
    selectAddress,
    loading,
    syncValueAndAutoVal,
  };
};

export default useAutoComplete;
