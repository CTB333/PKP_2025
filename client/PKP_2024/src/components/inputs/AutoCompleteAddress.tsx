import {View} from 'react-native';
import React from 'react';
import EditableSelect from './EditableSelect';
import {IAddress} from '../../interfaces/address';
import {addressToString} from '../../utils/toString';
import useAutoComplete from '../../hooks/components/useAutoComplete';

type AutoCompleteAddress = {
  label: string;
  value?: IAddress;
  setValue: (v?: IAddress) => void;
};

const AutoCompleteAddress = ({label, value, setValue}: AutoCompleteAddress) => {
  const {
    autoVal,
    setAutoVal,
    potentialAddress,
    selectAddress,
    loading,
    syncValueAndAutoVal,
  } = useAutoComplete({setValue});

  return (
    <View>
      <EditableSelect
        data={potentialAddress.map(v => ({
          value: addressToString(v),
          label: addressToString(v),
        }))}
        loading={loading}
        label={label}
        value={addressToString(value)}
        setValue={v => selectAddress(v)}
        modalValue={autoVal}
        setModalValue={setAutoVal}
        onModalOpen={syncValueAndAutoVal}
      />
    </View>
  );
};

export default AutoCompleteAddress;
