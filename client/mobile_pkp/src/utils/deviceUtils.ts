import {Platform} from 'react-native';

const selectAndroidFirst = (android: any, ios: any, defaultValue?: any) =>
  Platform.select({ios, android, default: defaultValue});
const selectIosFirst = (ios: any, android: any, defaultValue?: any) =>
  Platform.select({ios, android, default: defaultValue});

export const DeviceUtils = {
  selectAndroidFirst,
  selectIosFirst,
};
