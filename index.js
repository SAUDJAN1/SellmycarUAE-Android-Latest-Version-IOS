/**
 * @format
 */

import {AppRegistry} from 'react-native';
import App from './App';
import {name as appName} from './app.json';
import messaging from '@react-native-firebase/messaging';

// Register background handler Notification using Firebase
messaging().setBackgroundMessageHandler(async remoteMessage => {
  console.log('Message handled in the background!', remoteMessage);
});

// This is for kill mode of APP
messaging().getInitialNotification(async remoteMessage => {
  console.log('Message handled in the Kill stag!', remoteMessage);
});

// End of firebase notification here

AppRegistry.registerComponent(appName, () => App);
