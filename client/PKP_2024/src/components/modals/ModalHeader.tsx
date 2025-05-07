import React from 'react';
import {View} from 'react-native';
import STYLES from '../../styles';
import {Divider, Text} from 'react-native-paper';
import Spacing from '../Spacing';

type ModalHeaderProps = {
  title: string;
};

export const ModalHeader = ({title}: ModalHeaderProps) => {
  return (
    <View style={[STYLES.center, STYLES.relative]}>
      <Text variant="titleLarge" style={[STYLES.bold]}>
        {title}
      </Text>
      <Spacing vertical={10} />
      <Divider />
    </View>
  );
};
