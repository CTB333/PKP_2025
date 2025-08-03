import React from 'react';
import {HeaderIcon} from '../../stores/useHeaderStore';
import {Platform, View} from 'react-native';
import {Badge, Menu, Appbar, useTheme} from 'react-native-paper';
import STYLES from '../../styles';
import useIsOpenArray from '../../hooks/utils/useIsOpenArray';
import Animated from 'react-native-reanimated';
import CONSTANTS from '../../constants/Constants';

type AppHeaderItemProps = {
  value: HeaderIcon;
};

const AppHeaderItem = ({value}: AppHeaderItemProps) => {
  const theme = useTheme();
  const [isOpen, open, close, toggle] = useIsOpenArray();

  if (!value) return null;

  const onPress = () => {
    if (value.onPress) value.onPress();
    if (value.menuOptions) toggle();
  };

  const onDismiss = () => {
    close();
  };

  return (
    <View key={value.icon.toString()} style={[STYLES.relative]}>
      {value.badge !== undefined && (
        <Badge style={[{position: 'absolute', top: 0, right: 0}]}>
          {value.badge}
        </Badge>
      )}
      <Menu
        anchorPosition="bottom"
        anchor={
          <Animated.View
            style={[
              {
                transform: value.rotation
                  ? [{rotateY: `${value.rotation}deg`}]
                  : undefined,
              },
            ]}>
            <Appbar.Action
              color={value.color}
              loading={value.loading}
              icon={value.icon}
              size={CONSTANTS.icons.size.normal}
              onPress={onPress}
            />
          </Animated.View>
        }
        visible={isOpen}
        onDismiss={onDismiss}>
        {value.menuOptions &&
          value.menuOptions.map(option => {
            const onItemPress = () => {
              if (option.onPress) option.onPress();
              onDismiss();
            };
            return (
              <Menu.Item
                key={option.title}
                style={[
                  option.active
                    ? {
                        backgroundColor: theme.colors.primary,
                      }
                    : undefined,
                ]}
                titleStyle={[
                  option.active
                    ? {color: theme.colors.background, fontWeight: 'bold'}
                    : undefined,
                ]}
                title={option.title}
                onPress={onItemPress}
              />
            );
          })}
      </Menu>
    </View>
  );
};

export default AppHeaderItem;
