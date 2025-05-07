import React from 'react';
import {Portal} from 'react-native-paper';
import ModalTemplate, {ExtendModalTemplateProps} from './ModalTemplate';
import {useSearchLocationContext} from '../../context/SearchLocationProvider';
import AutoCompleteAddress from '../inputs/AutoCompleteAddress';
import Spacing from '../Spacing';
import Input from '../inputs/Input';
import {ModalHeader} from './ModalHeader';
import Button from '../buttons/Button';

type SearchLocationModalProps = ExtendModalTemplateProps & {};

const SearchLocationModal = ({
  isVisible,
  onDismiss,
}: SearchLocationModalProps) => {
  const {location, radius, setRadius, setSearchLocation} =
    useSearchLocationContext();

  const onRadiusChange = (val: string) => {
    const number = parseInt(val.trim());
    setRadius(Number.isNaN(number) ? 0 : number);
  };

  return (
    <Portal>
      <ModalTemplate
        isVisible={isVisible}
        onCancel={onDismiss}
        onDismiss={onDismiss}>
        <ModalHeader title="Location Settings" />
        <AutoCompleteAddress
          label="Show listings near"
          value={location}
          setValue={address => setSearchLocation(true, address)}
        />
        <Spacing vertical={15} />
        <Input
          placeHolder="Search within miles"
          value={`${radius}`}
          setValue={onRadiusChange}
        />
        <Spacing vertical={15} />
        <Button text="Confirm" onPress={onDismiss} />
      </ModalTemplate>
    </Portal>
  );
};

export default SearchLocationModal;
