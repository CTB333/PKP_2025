import React from 'react';
import {Pressable, StyleProp, View, ViewStyle} from 'react-native';
import {Icon, IconButton, Menu, Text, useTheme} from 'react-native-paper';
import useIsOpen from '../hooks/utils/useIsOpen';
import CONSTANTS from '../constants/Constants';
import STYLES from '../styles';
import {VariantProp} from 'react-native-paper/lib/typescript/components/Typography/types';

type MenuItemProps = {
  title: string;
  onPress?: (title: string) => void;
};

type SortingMenuProps = {
  items: MenuItemProps[];
  icon?: string;
  style?: StyleProp<ViewStyle>;
  title?: string;
  titleSize?: VariantProp<never>;
  selected?: string;
  iconSize?: number;
};

const SortingMenu = ({
  items,
  icon,
  style,
  title,
  titleSize,
  iconSize,
  selected,
}: SortingMenuProps) => {
  const {isOpen, open, close} = useIsOpen();
  const theme = useTheme();
  return (
    <Menu
      visible={isOpen}
      onDismiss={close}
      anchorPosition="bottom"
      elevation={4}
      style={style}
      contentStyle={[{backgroundColor: theme.colors.background}]}
      anchor={
        <Pressable style={style} onPress={open}>
          {({pressed}) => (
            <View style={[STYLES.row, {alignItems: 'center'}]}>
              <Text
                style={[
                  pressed ? STYLES.bold : undefined,
                  {
                    color: pressed
                      ? theme.colors.primary
                      : theme.colors.secondary,
                  },
                ]}
                variant={titleSize ?? 'titleMedium'}>
                {title}
              </Text>
              <IconButton
                containerColor={
                  pressed
                    ? theme.colors.surfaceDisabled
                    : theme.colors.background
                }
                icon={isOpen ? 'close' : icon ?? 'filter-variant'}
                size={iconSize ?? CONSTANTS.icons.size.normal * 1.15}
                iconColor={
                  pressed ? theme.colors.primary : theme.colors.secondary
                }
              />
            </View>
          )}
        </Pressable>
      }>
      {items.map(({title: itemTitle, onPress}) => {
        const isSelected = itemTitle === selected;
        return (
          <Menu.Item
            key={itemTitle}
            style={[
              isSelected ? {backgroundColor: theme.colors.primary} : undefined,
            ]}
            titleStyle={[
              isSelected ? {color: theme.colors.background} : undefined,
            ]}
            onPress={() => {
              onPress && onPress(itemTitle);
              close();
            }}
            title={itemTitle}
          />
        );
      })}
    </Menu>
  );
};

export default SortingMenu;
