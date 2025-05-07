import React, {useEffect, useState} from 'react';
import {ICreateAddress} from '../../interfaces/address';
import {Country, State, City} from 'country-state-city';

type UseAddressInput = {
  address: ICreateAddress;
  setAddress: React.Dispatch<React.SetStateAction<ICreateAddress>>;
};

type ICountryState = {
  name: string;
  code: string;
};

type IState = {
  name: string;
  code: string;
  country: string;
};

const useAddressInput = ({address, setAddress}: UseAddressInput) => {
  const [countries, setCountries] = useState<ICountryState[]>(
    Country.getAllCountries().map(v => ({name: v.name, code: v.isoCode})),
  );
  const [states, setStates] = useState<IState[]>(
    State.getStatesOfCountry('US').map(v => ({
      name: v.name,
      code: v.isoCode,
      country: v.countryCode,
    })),
  );
  const [cities, setCities] = useState<string[]>([]);

  useEffect(() => {
    setCountries(
      Country.getAllCountries().map(v => ({name: v.name, code: v.isoCode})),
    );
    setStates(
      State.getStatesOfCountry('US').map(v => ({
        name: v.name,
        code: v.isoCode,
        country: v.countryCode,
      })),
    );
  }, []);

  const setStreet = (street: string) => setAddress(prev => ({...prev, street}));

  const setCity = (city: string) => setAddress(prev => ({...prev, city}));

  const setPostal = (postal: string) => setAddress(prev => ({...prev, postal}));

  const setState = (state: string) => {
    const stateObj = states.find(v => v.name === state);
    if (stateObj)
      setCities(
        City.getCitiesOfState(stateObj.country, stateObj.code).map(v => v.name),
      );
    setAddress(prev => ({...prev, state}));
  };

  const setCountry = (country: string) => {
    const countryObj = countries.find(v => v.name === country);
    if (countryObj)
      setStates(
        State.getStatesOfCountry(countryObj.code).map(v => ({
          name: v.name,
          code: v.isoCode,
          country: v.countryCode,
        })),
      );
    setAddress(prev => ({...prev, country}));
  };

  return {
    countries,
    states,
    cities,

    setStreet,
    setCity,
    setPostal,
    setState,
    setCountry,
  };
};

export default useAddressInput;
