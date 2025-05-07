import {View} from 'react-native';
import React from 'react';
import STYLES from '../styles';
import {Divider, Text} from 'react-native-paper';
import Spacing from './Spacing';
import IconButton from './buttons/IconButton';

type FormHeaderProps = {
  title: string;
  leftAlign?: boolean;
  space?: number;
  spaceUnder?: number;

  accordionIsOpen?: boolean;
  accordionButtonPress?: () => void;
};

const FormHeader = ({
  title,
  leftAlign,
  space,
  spaceUnder,
  accordionIsOpen = false,
  accordionButtonPress,
}: FormHeaderProps) => {
  return (
    <View style={[]}>
      <View style={[leftAlign ? undefined : STYLES.center, STYLES.relative]}>
        <Text style={[STYLES.bold]} variant="titleLarge">
          {title}
        </Text>
        <Spacing vertical={space ?? 5} />

        {accordionButtonPress && (
          <View
            style={[
              STYLES.absoluteFill,
              STYLES.center,
              STYLES.row,
              {justifyContent: 'flex-end'},
            ]}>
            <IconButton
              onPress={accordionButtonPress}
              icon={accordionIsOpen ? 'chevron-up' : 'chevron-down'}
            />
          </View>
        )}
      </View>
      <Divider />
      <Spacing vertical={spaceUnder ?? 15} />
    </View>
  );
};

export default FormHeader;
