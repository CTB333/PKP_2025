import React from 'react';
import {ICreateAddress} from '../../interfaces/address';
import {TextInput} from 'react-native-paper';
import useAddressInput from '../../hooks/components/useAddressInput';
import Spacing from '../Spacing';
import Select from './Select';

type AddressInputProps = {
  address: ICreateAddress;
  setAddress: React.Dispatch<React.SetStateAction<ICreateAddress>>;
};

const AddressInput = ({address, setAddress}: AddressInputProps) => {
  const {
    countries,
    states,
    cities,
    setStreet,
    setCity,
    setPostal,
    setState,
    setCountry,
  } = useAddressInput({address, setAddress});

  return (
    <>
      <Select
        data={countries.map(v => ({value: v.name, label: v.name}))}
        label="Countries"
        value={address.country}
        setValue={setCountry}
      />
      <Spacing vertical={15} />
      <Select
        data={states.map(v => ({value: v.name, label: v.name}))}
        label="State"
        value={address.state}
        setValue={setState}
      />
      <Spacing vertical={15} />
      <Select
        data={cities.map(v => ({value: v, label: v}))}
        label="City"
        value={address.city}
        setValue={setCity}
      />
      <Spacing vertical={10} />
      <TextInput
        mode="outlined"
        label={'Postal Code'}
        value={address.postal}
        onChangeText={setPostal}
      />
      <Spacing vertical={10} />
      <TextInput
        mode="outlined"
        label={'Street'}
        value={address.street}
        onChangeText={setStreet}
      />
      {/* 
      <TextInput
        mode="outlined"
        label={'City'}
        value={address.city}
        onChangeText={setCity}
      />
      
      <TextInput
        mode="outlined"
        label={'State'}
        value={address.state}
        onChangeText={setState}
      />
      <TextInput
        mode="outlined"
        label={'Country'}
        value={address.country}
        onChangeText={setCountry}
      /> */}
    </>
  );
};

export default AddressInput;
