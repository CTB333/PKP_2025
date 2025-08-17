import {View, Text} from 'react-native';
import React, {useState} from 'react';
import randomName from '@scaleway/random-name';
import {subtractYears} from '../../utils/dates';

const useSignUpState = () => {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [userName, setUserName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [rePassword, setRePassword] = useState('');
  const [dob, setDob] = useState(new Date().getTime());

  const [isTestData, setIsTestData] = useState(false);

  const test_createFakeData = () => {
    setFirstName(randomName());
    setLastName(randomName());
    setUserName(randomName());
    setEmail(randomName() + '@gmail.com');
    setPhone('1234561234');
    setPassword('Test');
    setRePassword('Test');
    setDob(subtractYears(new Date(), 20).getTime());

    setIsTestData(true);
  };

  const clearState = () => {
    setFirstName('');
    setLastName('');
    setUserName('');
    setEmail('');
    setPhone('');
    setPassword('');
    setRePassword('');
    setDob(new Date().getTime());

    setIsTestData(false);
  };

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

    isTestData,
    test_createFakeData,
    clearState,
  };
};

export default useSignUpState;
