import React, {ReactNode} from 'react';
import {View} from 'react-native';
import {Modal, useTheme} from 'react-native-paper';
import IconButton from '../buttons/IconButton';
import STYLES from '../../styles';

export type ExtendModalTemplateProps = {
  isVisible: boolean;
  onDismiss?: () => void;
};

type ModalTemplateProps = ExtendModalTemplateProps & {
  children?: ReactNode;
  onCancel?: () => void;
};

const ModalTemplate = ({
  onDismiss,
  onCancel,
  isVisible,
  children,
}: ModalTemplateProps) => {
  const theme = useTheme();
  return (
    <Modal
      contentContainerStyle={[
        {
          backgroundColor: theme.colors.background,
          padding: 20,
          borderRadius: theme.roundness,
          position: 'relative',
        },
      ]}
      style={[{padding: 20}]}
      onDismiss={onDismiss}
      visible={isVisible}>
      <View style={[]}>{children}</View>
      {onCancel && (
        <View
          style={[STYLES.center, {position: 'absolute', top: 10, right: 10}]}>
          <IconButton onPress={onCancel} icon={'close'} />
        </View>
      )}
    </Modal>
  );
};

export default ModalTemplate;
