import React from 'react';
import 'react-native-gesture-handler';
import RootNavigation from './src/navigation/RootNavigation';
import SocketProvider from './src/context/SocketProvider';

import {LogBox} from 'react-native';
import AllProviders from './src/context/AllProviders';
import { useNotifications } from './src/utils/firebaseServices';

const IGNORED_LOGS = [
  '[Reanimated] Tried to modify key `reduceMotion` of an object which has been already passed to a worklet. See',
  'Tried to modify key `current` of an object which has been already passed to a worklet. See',
];
LogBox.ignoreLogs(IGNORED_LOGS);

if (__DEV__) {
  const withoutIgnored =
    (logger: any) =>
    (...args: any[]) => {
      const output = args.join(' ');

      if (!IGNORED_LOGS.some(log => output.includes(log))) {
        logger(...args);
      }
    };

  console.log = withoutIgnored(console.log);
  console.info = withoutIgnored(console.info);
  console.warn = withoutIgnored(console.warn);
  console.error = withoutIgnored(console.error);
}

const App = () => {
  useNotifications();

  return (
    <SocketProvider>
      <AllProviders>
        <RootNavigation />
      </AllProviders>
    </SocketProvider>
  );
};

export default App;
