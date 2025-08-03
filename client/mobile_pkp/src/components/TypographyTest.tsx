import {View} from 'react-native';
import React from 'react';
import {Text} from 'react-native-paper';
import {VariantProp} from 'react-native-paper/lib/typescript/components/Typography/types';

const TypographyTest = () => {
  const sizes = ['Small', 'Medium', 'Large'].reverse();
  const tags = ['display', 'headline', 'title', 'label', 'body'];

  const variants = tags.flatMap(tag => sizes.map(size => tag + size));
  return (
    <View>
      {variants.map(variant => (
        <Text key={variant} variant={variant as VariantProp<never>}>
          TypographyTest
        </Text>
      ))}
    </View>
  );
};

export default TypographyTest;
