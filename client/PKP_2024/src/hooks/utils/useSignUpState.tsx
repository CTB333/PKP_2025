import {View, Text} from 'react-native';
import React, {useState} from 'react';
import randomName from '@scaleway/random-name';
import {subtractYears} from '../../utils/dates';

const useSignUpState = () => {
  const [firstName, setFirstName] = useState(randomName());
  const [lastName, setLastName] = useState(randomName());
  const [userName, setUserName] = useState(randomName());
  const [email, setEmail] = useState(randomName() + '@gmail.com');
  const [phone, setPhone] = useState('1234561234');
  const [password, setPassword] = useState('Test');
  const [rePassword, setRePassword] = useState('Test');
  const [dob, setDob] = useState(subtractYears(new Date(), 20).getTime());

  return {
    firstName,
    setFirstName,
    lastName,
    setLastName,
    userName,
    setUserName,
    email,
    setEmail,
    phone,
    setPhone,
    password,
    setPassword,
    rePassword,
    setRePassword,
    dob,
    setDob,
  };
};

export default useSignUpState;
