import { useRef, useState } from "react";
import { useIsOpen, useLoadingError } from "../utils";
import { IAddress } from "../../interfaces";
import { useApi } from "../api";

export const useSearchLocationModal = () => {
  const { postAutoCompleteAddress } = useApi();

  const [isOpen, setIsOpen] = useIsOpen();
  const [loading, error] = useLoadingError();

  const [addressOptions, setAddressOptions] = useState<IAddress[]>([]);
  const [foundAddress, setFoundAddress] = useState<IAddress | undefined>(
    undefined
  );

  const requestCount = useRef(0);

  const [street, setStreet] = useState("");
  const [city, setCity] = useState("");
  const [state, setState] = useState("");
  const [zip, setZip] = useState("");
  const [country, setCountry] = useState("");

  const addressText = `${street.trim()} ${city.trim()} ${state.trim()} ${zip.trim()} ${country.trim()}`;

  const onChooseAddress = (address: IAddress) => {
    setFoundAddress(address);
    setStreet(address.street);
    setCity(address.city);
    setState(address.state);
    setZip(address.postal);
    setCountry(address.country);
  };

  const getAddressOptions = () => {
    loading.startLoad();

    requestCount.current += 1;

    postAutoCompleteAddress(
      { address: addressText, requestCount: requestCount.current },
      (res) => {
        loading.endLoad();

        if (res.err || !res.data)
          return error.setErr(res.err ?? `Internal Service Error`);

        setAddressOptions(res.data.addresses);
      }
    );
  };

  const closeModal = () => {
    setIsOpen.close();
  };

  const openModal = () => {
    setIsOpen.open();
  };

  const clear = () => {
    setAddressOptions([]);
    setFoundAddress(undefined);
    setStreet("");
    setCity("");
    setState("");
    setZip("");
    setCountry("");
    closeModal();
  };

  return {
    addressText,
    foundAddress,

    componentProps: {
      isOpen,
      addressOptions,
      state: {
        street,
        setStreet,
        city,
        setCity,
        state,
        setState,
        zip,
        setZip,
        country,
        setCountry,
      },
      onChooseAddress,
      getAddressOptions,
      clear,
      close: closeModal,
    },

    openModal,
  };
};
