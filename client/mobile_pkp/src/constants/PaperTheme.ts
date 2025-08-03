import {Platform} from 'react-native';
import {configureFonts, DefaultTheme} from 'react-native-paper';
import {MD3Type} from 'react-native-paper/lib/typescript/types';
import COLORS from './Colors';
import {DeviceUtils} from '../utils/deviceUtils';

const {selectAndroidFirst} = DeviceUtils;

const MULTIPLIER = 2;

const fontConfig = {
  displayLarge: {
    fontSize: selectAndroidFirst(57 * MULTIPLIER, 57),
    lineHeight: selectAndroidFirst(64 * MULTIPLIER, 64),
  },
  displayMedium: {
    fontSize: selectAndroidFirst(45 * MULTIPLIER, 45),
    lineHeight: selectAndroidFirst(52 * MULTIPLIER, 52),
  },
  displaySmall: {
    fontSize: selectAndroidFirst(36 * MULTIPLIER, 36),
    lineHeight: selectAndroidFirst(44 * MULTIPLIER, 44),
  },

  headlineLarge: {
    fontSize: selectAndroidFirst(32 * MULTIPLIER, 32),
    lineHeight: selectAndroidFirst(40 * MULTIPLIER, 40),
  },
  headlineMedium: {
    fontSize: selectAndroidFirst(28 * MULTIPLIER, 28),
    lineHeight: selectAndroidFirst(36 * MULTIPLIER, 36),
  },
  headlineSmall: {
    fontSize: selectAndroidFirst(24 * MULTIPLIER, 24),
    lineHeight: selectAndroidFirst(32 * MULTIPLIER, 32),
  },

  titleLarge: {
    fontSize: selectAndroidFirst(22 * MULTIPLIER, 22),
    lineHeight: selectAndroidFirst(28 * MULTIPLIER, 28),
  },
  titleMedium: {
    fontSize: selectAndroidFirst(16 * MULTIPLIER, 16),
    lineHeight: selectAndroidFirst(24 * MULTIPLIER, 24),
  },
  titleSmall: {
    fontSize: selectAndroidFirst(14 * MULTIPLIER, 14),
    lineHeight: selectAndroidFirst(20 * MULTIPLIER, 20),
  },

  labelLarge: {
    fontSize: selectAndroidFirst(14 * MULTIPLIER, 14),
    lineHeight: selectAndroidFirst(20 * MULTIPLIER, 20),
  },
  labelMedium: {
    fontSize: selectAndroidFirst(12 * MULTIPLIER, 12),
    lineHeight: selectAndroidFirst(16 * MULTIPLIER, 16),
  },
  labelSmall: {
    fontSize: selectAndroidFirst(11 * MULTIPLIER, 11),
    lineHeight: selectAndroidFirst(16 * MULTIPLIER, 16),
  },

  bodyLarge: {
    fontSize: selectAndroidFirst(16 * MULTIPLIER, 16),
    lineHeight: selectAndroidFirst(24 * MULTIPLIER, 24),
  },
  bodyMedium: {
    fontSize: selectAndroidFirst(14 * MULTIPLIER, 14),
    lineHeight: selectAndroidFirst(20 * MULTIPLIER, 20),
  },
  bodySmall: {
    fontSize: selectAndroidFirst(12 * MULTIPLIER, 12),
    lineHeight: selectAndroidFirst(16 * MULTIPLIER, 16),
  },
};

export const AppTheme = {
  ...DefaultTheme,
  roundness: 5,
  colors: {
    ...DefaultTheme.colors,
    primary: COLORS.primary,
    secondary: COLORS.secondary,
    tertiary: COLORS.tertiary,
    surfaceDisabled: COLORS.disabled,
  },
  fonts: configureFonts({config: fontConfig}),
};
