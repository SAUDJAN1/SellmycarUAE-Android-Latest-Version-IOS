
import React, { useEffect } from 'react';
import RootNavigator from './src/navigation/RootNavigator';
import messaging from '@react-native-firebase/messaging';

const App = () => {
  useEffect(() => {
    const requestUserPermission = async () => {
      const authStatus = await messaging().requestPermission();
      const enabled =
        authStatus === messaging.AuthorizationStatus.AUTHORIZED ||
        authStatus === messaging.AuthorizationStatus.PROVISIONAL;

      if (enabled) {
        console.log('Authorization status:', authStatus);
      }else {
        console.log('Notification permission not granted');
      }
    };

    requestUserPermission();
  }, []);
  return <RootNavigator />;
 

};



export default App;
