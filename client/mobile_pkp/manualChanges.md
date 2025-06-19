## ios/Podfile

- rn-fetch-blob
  - Added pod
- react-native-permissions
  - Replaced 'Pod::Executable' with 'node_require'
  - Added 'setup_permissions' method with permissions app needs
    - Camera
    - Location
    - Media & Photo Library
    - Notifications

## ios/Info.plist

- @react-native-vector-icons/common @react-native-vector-icons/ionicons
  - Added 'UIAppFonts' key with ionicons value
- react-native-permissions
  - Added 'NS...' keys and values for
    - Camera
    - Location
    - Media & Photo Library
    - Notifications

## android/app/src/main/AndroidManifest.xml

- rn-fetch-blob
  - Added 'uses-permissions'
    - Write Storage
  - Added action
- react-native-permissions
  - Added 'uses-permissions'
    <!-- react-native-image-picker does not need this permission - Camera -->
    - Location
    - Media & Photo Library
    - Notifications

## android/build.gradle

- react-native-inappbrowser-reborn
  - Added 'androidX...' to buildscript > ext

## babel.config.js

- react-native-reanimated
  - Added 'react-native-reanimated/plugin' to plugins **Has to be listed last**

## metro.config.js

- react-native-reanimated
  - Wrapped export with 'wrapWithReanimatedMetroConfig'

## package.json

- react-native-reanimated
  - Added '--reset-cache' to start script
