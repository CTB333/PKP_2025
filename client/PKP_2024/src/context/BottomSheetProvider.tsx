import {View, Text} from 'react-native';
import React, {
  ReactNode,
  createContext,
  useContext,
  useRef,
  useState,
} from 'react';
import STYLES from '../styles';
import BottomSheet, {BottomSheetView} from '@gorhom/bottom-sheet';
import {Surface, useTheme} from 'react-native-paper';

type SnapPoint = string | number;

type BottomSheetContextState = {
  snapPoints: SnapPoint[];
  component: ReactNode;
  isOpen: boolean;
};

type BottomSheetContext = BottomSheetContextState & {
  setSnapPoints: (points: SnapPoint[]) => void;
  setComponent: (component: ReactNode) => void;
  open: (index?: number) => void;
  close: () => void;
};

const Context = createContext<BottomSheetContext>({
  isOpen: false,
  snapPoints: [],
  component: null,
  setSnapPoints: () => {},
  setComponent: () => {},
  open: () => {},
  close: () => {},
});

export const useBottomSheet = () => useContext(Context);

type BottomSheetProviderProps = {
  children?: ReactNode;
};

const BottomSheetProvider = ({children}: BottomSheetProviderProps) => {
  const theme = useTheme();
  const sheet = useRef<BottomSheet>(null);

  const [isOpen, setIsOpen] = useState(false);
  const [snapPoints, setSnapPoints] = useState<(number | string)[]>(['20%']);
  const [component, setComponent] = useState<ReactNode>(null);

  const open = (index?: number) => {
    if (!sheet.current) return;
    sheet.current.snapToIndex(index ?? snapPoints.length - 1);
    setIsOpen(true);
  };

  const close = () => {
    if (!sheet.current) return;
    sheet.current.close();
    setIsOpen(false);
  };

  return (
    <Context.Provider
      value={{
        isOpen,
        snapPoints,
        setSnapPoints,
        component,
        setComponent,
        open,
        close,
      }}>
      <View style={[STYLES.flex1]}>
        {children}

        <BottomSheet
          style={[
            {
              borderColor: theme.colors.secondary,
              borderTopWidth: 3,
              borderLeftWidth: 3,
              borderEndWidth: 3,
              borderTopEndRadius: 20,
              borderTopLeftRadius: 20,
            },
          ]}
          ref={sheet}
          enablePanDownToClose
          snapPoints={snapPoints}
          index={-1}>
          <BottomSheetView style={[STYLES.flex1]}>{component}</BottomSheetView>
        </BottomSheet>
      </View>
    </Context.Provider>
  );
};

export default BottomSheetProvider;
