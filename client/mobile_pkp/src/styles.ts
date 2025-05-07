import {Dimensions, StyleSheet, ViewStyle} from 'react-native';
import COLORS from './constants/Colors';

export const {height: ScreenHeight, width: ScreenWidth} =
  Dimensions.get('screen');

const STYLES = StyleSheet.create({
  center: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  space: {justifyContent: 'space-between'},
  spaceEvent: {justifyContent: 'space-evenly'},
  row: {
    flexDirection: 'row',
  },
  column: {
    flexDirection: 'column',
  },
  flex1: {
    flex: 1,
  },
  hidden: {
    opacity: 0,
    display: 'none',
  },
  hiddenOpacity: {
    opacity: 0,
  },
  bold: {
    fontWeight: 'bold',
  },
  relative: {
    position: 'relative',
  },
  absolute: {
    position: 'absolute',
  },
  absoluteFill: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  width: {
    width: '100%',
  },
  height: {
    height: '100%',
  },
  border: {
    borderWidth: 1,
    borderColor: COLORS.secondary,
    borderStyle: 'solid',
  },
  borderBottom: {
    borderBottomWidth: 1,
    borderColor: COLORS.secondary,
    borderStyle: 'solid',
  },
  textCenter: {
    textAlign: 'center',
  },
});

export const pressedOpacity = (pressed: boolean): ViewStyle => ({
  opacity: pressed ? 0.8 : 1,
});

export default STYLES;
