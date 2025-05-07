import React from 'react';
import {View} from 'react-native';
import {Text} from 'react-native-paper';
import STYLES from '../styles';

export type CheckoutItemProps = {
  title: string;
  price: number;
  bold?: boolean;
};

const CheckoutItem = ({title, price, bold}: CheckoutItemProps) => {
  return (
    <View
      style={[STYLES.row, STYLES.center, {justifyContent: 'space-between'}]}>
      <Text style={bold ? [STYLES.bold] : []} variant="bodyLarge">
        {title}
      </Text>
      <Text style={bold ? [STYLES.bold] : []} variant="bodyLarge">
        ${price.toFixed(2)}
      </Text>
    </View>
  );
};

export default CheckoutItem;
