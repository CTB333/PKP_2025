import {useState} from 'react';

const useLoginState = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  return {
    email,
    setEmail,
    password,
    setPassword,
  };
};

export default useLoginState;
