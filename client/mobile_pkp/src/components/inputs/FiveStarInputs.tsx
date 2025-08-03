import React from 'react';
import {View} from 'react-native';
import StarInput from './StarInput';
import STYLES from '../../styles';
import {Rating} from '../../interfaces/review';
import CONSTANTS from '../../constants/Constants';

type FiveStarInputsProps = {
  value: Rating;
  size?: number;
  setValue?: (v: Rating) => void;
};

const FiveStarInputs = ({
  value,
  size = CONSTANTS.icons.size.normal * 2,
  setValue,
}: FiveStarInputsProps) => {
  const readOnly = setValue === undefined;

  const onZeroPress = (val: Rating) => () => {
    if (readOnly) return;
    if (value === val) setValue(0);
    else setValue(val);
  };

  const onChange = (val: Rating) => {
    if (readOnly) return;
    setValue(val);
  };

  const isHalf = (val: number) => {
    if (val === value) return true;
    if (value > val) return false;
    return undefined;
  };

  return (
    <View style={[STYLES.row, STYLES.center, {justifyContent: 'space-evenly'}]}>
      <StarInput
        size={size}
        readOnly={readOnly}
        isHalf={isHalf(0.5)}
        onHalfPress={onZeroPress(0.5)}
        onPress={onZeroPress(1)}
      />
      <StarInput
        size={size}
        readOnly={readOnly}
        isHalf={isHalf(1.5)}
        onHalfPress={() => onChange(1.5)}
        onPress={() => onChange(2)}
      />
      <StarInput
        size={size}
        readOnly={readOnly}
        isHalf={isHalf(2.5)}
        onHalfPress={() => onChange(2.5)}
        onPress={() => onChange(3)}
      />
      <StarInput
        size={size}
        readOnly={readOnly}
        isHalf={isHalf(3.5)}
        onHalfPress={() => onChange(3.5)}
        onPress={() => onChange(4)}
      />
      <StarInput
        size={size}
        readOnly={readOnly}
        isHalf={isHalf(4.5)}
        onHalfPress={() => onChange(4.5)}
        onPress={() => onChange(5)}
      />
    </View>
  );
};

export default FiveStarInputs;
