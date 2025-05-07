import React, {ReactNode, useCallback, useEffect, useRef} from 'react';
import RNBottomSheet, {BottomSheetView} from '@gorhom/bottom-sheet';
import STYLES from '../styles';

type BottomSheetProps = {
  children?: ReactNode;
  snapPoints?: (number | string)[];
  isOpen?: boolean;
};

const BottomSheet = ({
  children,
  isOpen,
  snapPoints = ['20%', '50%', '100%'],
}: BottomSheetProps) => {
  const sheet = useRef<RNBottomSheet>(null);

  useEffect(() => {
    if (isOpen) openSheet();
    else closeSheet();
  }, [isOpen, sheet.current]);

  const closeSheet = () => {
    if (!sheet.current) return;

    sheet.current.close();
  };

  const openSheet = () => {
    if (!sheet.current) return;

    sheet.current.expand();
  };

  const handleSheetChanges = useCallback((index: number) => {
    console.log('handleSheetChanges', index);
  }, []);

  return (
    <RNBottomSheet
      ref={sheet}
      enablePanDownToClose
      index={isOpen ? undefined : -1}
      snapPoints={snapPoints}
      onChange={handleSheetChanges}>
      <BottomSheetView style={[STYLES.flex1]}>{children}</BottomSheetView>
    </RNBottomSheet>
  );
};

export default BottomSheet;
