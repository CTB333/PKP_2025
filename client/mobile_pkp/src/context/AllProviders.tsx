import {NavigationContainer} from '@react-navigation/native';
import React, {ReactNode} from 'react';
import {ClickOutsideProvider} from 'react-native-click-outside';
import {GestureHandlerRootView} from 'react-native-gesture-handler';
import {MD3Theme, DefaultTheme, PaperProvider} from 'react-native-paper';
import {SafeAreaProvider} from 'react-native-safe-area-context';
import COLORS from '../constants/Colors';
import BottomSheetProvider from './BottomSheetProvider';
import HeaderProvider from './HeaderProvider';
import useInitStripe from '../hooks/api/useInitStripe';
import {StripeProvider} from '@stripe/stripe-react-native';
import SearchLocationProvider from './SearchLocationProvider';
import MaterialDesignIcons from '@react-native-vector-icons/material-design-icons';
import {MaterialDesignIconsNames} from '../components/buttons/IconTypes';

const theme: MD3Theme = {
  ...DefaultTheme,
  roundness: 5,
  colors: {
    ...DefaultTheme.colors,
    primary: COLORS.primary,
    secondary: COLORS.secondary,
    tertiary: COLORS.tertiary,
    surfaceDisabled: COLORS.disabled,
  },
};

type AllProvidersProps = {
  children: ReactNode;
};

const AllProviders = ({children}: AllProvidersProps) => {
  const publishKey = useInitStripe();

  return (
    <StripeProvider
      publishableKey={publishKey}
      // merchantIdentifier="merchant.identifier" // required for Apple Pay
      // urlScheme="your-url-scheme" // required for 3D Secure and bank redirects
    >
      <GestureHandlerRootView style={{flex: 1}}>
        <SafeAreaProvider>
          <ClickOutsideProvider>
            <NavigationContainer>
              <HeaderProvider>
                <PaperProvider
                  theme={theme}
                  settings={{
                    icon: props => (
                      <MaterialDesignIcons
                        {...props}
                        name={props.name as MaterialDesignIconsNames}
                      />
                    ),
                  }}>
                  <SearchLocationProvider>
                    <BottomSheetProvider>{children}</BottomSheetProvider>
                  </SearchLocationProvider>
                </PaperProvider>
              </HeaderProvider>
            </NavigationContainer>
          </ClickOutsideProvider>
        </SafeAreaProvider>
      </GestureHandlerRootView>
    </StripeProvider>
  );
};

export default AllProviders;
