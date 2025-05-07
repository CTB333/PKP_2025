import {View, Text} from 'react-native';
import React, {useEffect, useRef, useState} from 'react';
import {useSocketContext} from '../../context/SocketProvider';
import toString from '../../utils/toString';

const useSocket = (
  address: string,
  success: (...args: any[]) => void,
  error: (...args: any[]) => void,
  deps: any[] = [],
) => {
  const recieved = useRef(false);
  const [stateRecieved, setStateRecieved] = useState(false);
  const socket = useSocketContext();

  useEffect(() => {
    if (!socket) {
      return () => {};
    }

    socket.on(address + ':success', (...args) => {
      if (recieved.current || stateRecieved) return;

      recieved.current = true;
      setStateRecieved(true);

      timeout();
      success(...args);
    });

    socket.on(address + ':error', (...args) => {
      if (recieved.current || stateRecieved) return;

      console.log(`Error Forwarded: ${address}`);

      recieved.current = true;
      setStateRecieved(true);

      timeout();
      error(...args);
    });
  }, [address, socket?.connected, success, error, ...deps]);

  const timeout = () => {
    setTimeout(() => {
      recieved.current = false;
      setStateRecieved(false);
    }, 750);
  };

  const emit = (data?: any) => {
    if (!socket) {
      console.log(`Internal Network Error`);
      return error('Internal Network Error');
    }
    socket.emit(address, data);
  };

  return emit;
};

export default useSocket;
