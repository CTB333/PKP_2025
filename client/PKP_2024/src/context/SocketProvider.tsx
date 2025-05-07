import {View, Text} from 'react-native';
import React, {
  ReactNode,
  createContext,
  useContext,
  useEffect,
  useState,
} from 'react';
import {Socket, io} from 'socket.io-client';
import CONSTANTS from '../constants/Constants';

type SocketContextType = {
  socket?: Socket;
};

const Context = createContext<SocketContextType>({
  socket: undefined,
});

export const useSocketContext = () => {
  const {socket} = useContext(Context);
  return socket;
};

type SocketProviderProps = {
  children: ReactNode;
};

const SocketProvider = ({children}: SocketProviderProps) => {
  const [socket, setSocket] = useState<Socket | undefined>(undefined);

  useEffect(() => {
    setSocket(io(CONSTANTS.serverUrl));

    return () => {
      setSocket(prev => {
        if (prev) {
          prev.disconnect();
        }
        return undefined;
      });
    };
  }, []);

  return <Context.Provider value={{socket}}>{children}</Context.Provider>;
};

export default SocketProvider;
