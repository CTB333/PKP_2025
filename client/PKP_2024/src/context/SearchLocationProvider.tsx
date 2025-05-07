import React, {
  createContext,
  PropsWithChildren,
  useContext,
  useState,
} from 'react';
import {IAddress} from '../interfaces/address';
import {useModalState} from '../hooks/utils/useModalState';
import SearchLocationModal from '../components/modals/SearchLocationModal';

export type SearchLocationState = {
  location?: IAddress;
  radius: number;
  isCustom: boolean;
};

type SearchLocationContextType = SearchLocationState & {
  setSearchLocation: (isCustome: boolean, location?: IAddress) => void;
  setRadius: (rad: number) => void;
  openModal: () => void;
  closeModal: () => void;
};

const Context = createContext<SearchLocationContextType>({
  location: undefined,
  radius: 5,
  isCustom: false,
  setSearchLocation: () => {},
  setRadius: () => {},
  openModal: () => {},
  closeModal: () => {},
});

export const useSearchLocationContext = () => useContext(Context);

const SearchLocationProvider = ({children}: PropsWithChildren) => {
  const {isModalOpen, openModal, closeModal} = useModalState();

  const [location, setLocation] = useState<IAddress | undefined>(undefined);
  const [radius, setRadius] = useState(5);
  const [isCustom, setIsCustom] = useState(false);

  const setSearchLocation = (isCustom: boolean, address?: IAddress) => {
    setLocation(address);
    setIsCustom(isCustom);
  };

  return (
    <Context.Provider
      value={{
        isCustom,
        location,
        radius,
        setRadius,
        setSearchLocation,
        openModal,
        closeModal,
      }}>
      {children}

      <SearchLocationModal isVisible={isModalOpen} onDismiss={closeModal} />
    </Context.Provider>
  );
};

export default SearchLocationProvider;
