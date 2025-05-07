import {ExpandableView} from '@pietile-native-kit/expandable-view';
import React, {ReactNode} from 'react';
import {Pressable, View} from 'react-native';
import useIsOpenArray from '../hooks/utils/useIsOpenArray';

type AccordionProps = {
  control?: {
    open: boolean;
    toggle: () => void;
  };
  header: (isOpen: boolean, pressed?: boolean) => ReactNode;
  content: ReactNode;
};

const Accordion = ({control, header, content}: AccordionProps) => {
  const [isOpen, _, __, toggle] = useIsOpenArray();
  return (
    <View>
      <Pressable onPress={control?.toggle ?? toggle}>
        {({pressed}) => header(control ? control.open : isOpen, pressed)}
      </Pressable>

      <ExpandableView show={control ? control.open : isOpen}>
        {content}
      </ExpandableView>
    </View>
  );
};

export default Accordion;
