import {ExpandableView} from '@pietile-native-kit/expandable-view';
import React, {ReactNode} from 'react';
import {Pressable, View} from 'react-native';
import useIsOpenArray from '../hooks/utils/useIsOpenArray';
import STYLES from '../styles';
import {Text} from 'react-native-paper';
import IconButton from './buttons/IconButton';

type AccordionProps = {
  control?: {
    open: boolean;
    toggle: () => void;
  };
  header: (isOpen: boolean, pressed?: boolean) => ReactNode;
  content: ReactNode;
  initialIsOpen?: boolean;
};

const Accordion = ({
  control,
  header,
  content,
  initialIsOpen = false,
}: AccordionProps) => {
  const [isOpen, _, __, toggle] = useIsOpenArray(initialIsOpen);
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

enum HeaderVariant {
  Underline = 'Underline',
}

type HeaderProps = {
  variant?: HeaderVariant;
  title: string;
  isOpen?: boolean;
  pressed?: boolean;
};

const Header = ({
  variant = HeaderVariant.Underline,
  title,
  isOpen,
  pressed,
}: HeaderProps) => {
  return (
    <View
      style={[
        STYLES.row,
        STYLES.center,
        STYLES.space,
        STYLES.borderBottom,
        {marginBottom: isOpen ? 15 : 0},
      ]}>
      <Text variant="titleLarge" style={[STYLES.bold]}>
        {title}
      </Text>
      <IconButton icon={isOpen ? 'chevron-up' : 'chevron-down'} />
    </View>
  );
};

Accordion.Header = Header;
Accordion.HeaderVariant = HeaderVariant;

export default Accordion;
