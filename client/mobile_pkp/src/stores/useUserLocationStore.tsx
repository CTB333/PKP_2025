import {create} from 'zustand';
import {IAddress} from '../interfaces/address';

type UserLocationStoreState = {
  location?: IAddress;
};

type UserLocationStore = UserLocationStoreState & {
  setUserLocation: (location?: IAddress) => void;
};

export const useUserLocationStore = create<UserLocationStore>()(set => ({
  location: undefined,
  setUserLocation: location => set(state => ({location})),
}));
