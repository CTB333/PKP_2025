import React, {useState} from 'react';
import DropDown from 'react-native-paper-dropdown';

export type SelectData = {
  value: string;
  label: string;
};

type ISelect = {
  data: SelectData[];
  label: string;
  value: string;
  setValue: (v: string) => void;
};

const Select = ({data, label, value, setValue}: ISelect) => {
  const [open, setOpen] = useState(false);

  return (
    <DropDown
      list={data}
      setValue={setValue}
      onDismiss={() => setOpen(false)}
      showDropDown={() => setOpen(true)}
      visible={open}
      value={value}
      mode="outlined"
      label={label}
      placeholder={label}
    />
  );
};

export default Select;
