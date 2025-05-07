import {View} from 'react-native';
import React, {useState} from 'react';
import {BottomTabHeaderProps} from '@react-navigation/bottom-tabs';
import {Appbar, Badge, Menu, Text, useTheme} from 'react-native-paper';
import STYLES from '../../styles';
import {StackHeaderProps} from '@react-navigation/stack';
import {useHeaderStore} from '../../stores/useHeaderStore';
import {produce} from 'immer';
import AppHeaderItem from './AppHeaderItem';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {TouchableOpacity} from 'react-native-gesture-handler';
import CONSTANTS from '../../constants/Constants';

const AppHeader = ({
  navigation,
  options,
  route,
}: BottomTabHeaderProps | StackHeaderProps) => {
  const {top, left, right} = useSafeAreaInsets();
  const paddingTop = top - 10;
  const paddingHorizontal = left + 10;
  const paddingBottom = 0;

  const theme = useTheme();

  const {
    leftIcons: allLeftIcons,
    rightIcons: allRightIcons,
    leftComponent,
    rightComponent,
    title,
    subTitle,
    onSubTitle,
  } = useHeaderStore();

  const leftIcons = allLeftIcons.filter(
    icon => icon !== undefined && icon !== null,
  );
  const rightIcons = allRightIcons.filter(
    icon => icon !== undefined && icon !== null,
  );

  return (
    <View
      style={[
        STYLES.relative,
        STYLES.row,
        STYLES.center,
        STYLES.space,
        {paddingTop, paddingHorizontal, paddingBottom},
        {backgroundColor: theme.colors.background},
      ]}>
      <View style={[STYLES.row]}>
        {leftComponent}
        {leftIcons.map(value => {
          return <AppHeaderItem key={value.icon.toString()} value={value} />;
        })}
      </View>

      {(title || subTitle) && (
        <View
          style={[
            STYLES.hiddenOpacity,
            STYLES.center,
            STYLES.column,
            {paddingTop, paddingHorizontal, paddingBottom},
            {zIndex: -1},
          ]}>
          <Text variant={'titleLarge'} style={[STYLES.bold]}>
            h
          </Text>
          {subTitle && (
            <Text
              variant={'titleSmall'}
              style={[{color: theme.colors.surfaceDisabled}]}>
              H
            </Text>
          )}
        </View>
      )}

      <View style={[STYLES.row]}>
        {rightIcons.map(value => {
          return <AppHeaderItem key={value.icon.toString()} value={value} />;
        })}
        {rightComponent}
      </View>

      <View
        style={[
          STYLES.absoluteFill,
          STYLES.center,
          STYLES.column,
          {paddingTop, paddingHorizontal, paddingBottom},
          // {zIndex: 0, backgroundColor: 'green'},
        ]}>
        <Text variant={'titleLarge'} style={[STYLES.bold]}>
          {title}
        </Text>
        {subTitle && (
          <TouchableOpacity
            onPress={onSubTitle}
            activeOpacity={onSubTitle ? CONSTANTS.activeOpacity : 1}>
            <Text
              variant={'titleSmall'}
              style={[{color: theme.colors.surfaceDisabled}]}>
              {subTitle}
            </Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );

  // return (
  //   <Appbar.Header
  //     mode="center-aligned"
  //     style={[STYLES.relative, {backgroundColor: 'green'}]}>
  //     <View style={[STYLES.absolute, STYLES.row, {left: 10}]}>
  // {leftComponent}
  // {leftIcons.map(value => {
  //   return <AppHeaderItem key={value.icon.toString()} value={value} />;
  // })}
  //     </View>

  //     <Appbar.Content
  //       titleStyle={[{fontWeight: 'bold'}]}
  //       title={title ?? route.name}
  //     />

  //     <View style={[STYLES.absolute, STYLES.row, {right: 10}]}>
  // {rightIcons.map(value => {
  //   return <AppHeaderItem key={value.icon.toString()} value={value} />;
  // })}
  // {rightComponent}
  //     </View>
  //   </Appbar.Header>
  // );
};

export default AppHeader;
