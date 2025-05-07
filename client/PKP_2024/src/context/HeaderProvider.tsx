import {View, Text} from 'react-native';
import React, {ReactNode, createContext, useContext, useState} from 'react';
import {IconSource} from 'react-native-paper/lib/typescript/components/Icon';

/**
 *  ********* Depreciated? *********
 */

type HeaderIcon = {
  icon: IconSource;
  onPress?: () => void;
  color?: string;
  loading?: boolean;
};

export type HeaderContextState = {
  left: HeaderIcon[];
  right: HeaderIcon[];
  title?: string;
};

type HeaderContextType = HeaderContextState & {
  setLeft: (v: HeaderIcon[]) => void;
  setRight: (v: HeaderIcon[]) => void;
  setTitle: (v?: string) => void;
};

const Context = createContext<HeaderContextType>({
  left: [],
  right: [],
  setLeft: () => {},
  setRight: () => {},
  title: undefined,
  setTitle: () => {},
});

export const useHeaderContext = () => useContext(Context);

type HeaderProviderProps = {
  children: ReactNode;
};

const HeaderProvider = ({children}: HeaderProviderProps) => {
  const [title, setTitle] = useState<string | undefined>(undefined);
  const [left, setLeft] = useState<HeaderIcon[]>([]);
  const [right, setRight] = useState<HeaderIcon[]>([]);

  return (
    <Context.Provider
      value={{
        left,
        right,
        setLeft,
        setRight,
        title,
        setTitle,
      }}>
      {children}
    </Context.Provider>
  );
};

export default HeaderProvider;
