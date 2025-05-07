import React, {useEffect} from 'react';
import GetLocation from 'react-native-get-location';
import toString from '../../utils/toString';
import useEffectOnce from './useEffectOnce';
import useFocusedPage from '../../stores/useFocusedPage';
import {PageNames} from '../../navigation/PageNames';
import {useUserLocationStore} from '../../stores/useUserLocationStore';
import useFetch from './useFetch';
import {IAddress} from '../../interfaces/address';
import {useSearchLocationContext} from '../../context/SearchLocationProvider';

const useGetUserLocation = () => {
  const focusedPage = useFocusedPage(state => state.focused);
  const {location: userLocation, setUserLocation} = useUserLocationStore();
  const {location, setSearchLocation} = useSearchLocationContext();

  const {post} = useFetch();

  useEffect(() => {
    if (userLocation) return;
    if (focusedPage === PageNames.Scheduled) getUserLocation();
  }, [focusedPage]);

  const getUserLocation = () => {
    (async () => {
      try {
        const {latitude, longitude} = await GetLocation.getCurrentPosition({
          enableHighAccuracy: true,
          timeout: 60000,
        });

        let response = await post<{address?: IAddress}>(
          `/address/from-latlng`,
          {
            lat: latitude,
            lng: longitude,
          },
        );

        if (!response.data?.address || response.err) {
          throw Error(`Could not convert latlng to address`);
        }

        const address = response.data.address;
        console.log(toString(address));

        setUserLocation(address);
        setSearchLocation(false, address);
      } catch (err: any) {
        console.log(`Get User Location Error:`);
        console.log(err.message);
        console.log(``);
        setUserLocation(undefined);
        setSearchLocation(true, {
          street: `65 Marine Drive`,
          city: `Buffalo`,
          state: `NY`,
          postal: `14228`,
          country: `United States`,
          lat: 43.028302,
          lng: -78.792011,
        });
      }
    })();
  };
};

export default useGetUserLocation;
