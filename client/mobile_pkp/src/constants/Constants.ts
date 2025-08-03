import {Dimensions, Platform} from 'react-native';
import {DeviceUtils} from '../utils/deviceUtils';

const CONSTANTS = {
  serverUrl: `http://localhost:3051`,
  imageHeight: (Dimensions.get('screen').height / 4) * 1.35,
  activeOpacity: 0.5,

  icons: {
    size: {
      normalActive: DeviceUtils.selectAndroidFirst(28 * 2, 28),
      normal: DeviceUtils.selectAndroidFirst(22 * 2, 22),
      small: DeviceUtils.selectAndroidFirst(18 * 2, 18),
    },
  },
};

export default CONSTANTS;
