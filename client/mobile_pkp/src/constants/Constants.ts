import {Dimensions, Platform} from 'react-native';

const CONSTANTS = {
  serverUrl: `http://${
    // Platform.OS === 'android' ? '192.168.18.89' : 'localhost'
    'localhost'
  }:3051`,
  imageHeight: (Dimensions.get('screen').height / 4) * 1.35,
  iconSize: 18,
  activeOpacity: 0.5,
};

export default CONSTANTS;
