// import React from 'react';
// import {createStackNavigator} from '@react-navigation/stack';
// import SplashScreen from '../screens/SplashScreen';
// import Login from '../screens/Login';
// import Register from '../screens/Register';

// import Dashboard from '../screens/dashboard/Dashboard';
// import Verification from '../screens/Verification';
// import TermsConditions from '../screens/TermsConditions.jsx';
// import { primaryColor } from '../utils/color.js';
// import PrivacyPolicy from '../screens/PrivacyPolicy.jsx';

// // Import other screens you need in your main app flow

// const Stack = createStackNavigator();

// const AppNavigator = () => {
//   return (
//     <Stack.Navigator>
//       <Stack.Screen
//         name="splash"
//         component={SplashScreen}
//         options={{headerShown: false}}
//       />
//       {/* <Stack.Screen name="login" component={Login} options={{ headerShown:false }} /> */}
//       <Stack.Screen
//         name="signin"
//         component={Login}
//         options={{headerShown: false}}
//       />
//       <Stack.Screen
//         name="register"
//         component={Register}
//         options={{headerShown: false}}
//       />
//       <Stack.Screen
//         name="verification"
//         component={Verification}
//         options={{headerShown: false}}
//       />
//       <Stack.Screen
//         name="dashboard"
//         component={Dashboard}
//         options={{headerShown: false}}
//       />
//       <Stack.Screen
//         name="termsconditions"
//         component={TermsConditions}
//         options={{headerShown: true, headerTitle: 'Terms & Conditions ',headerTintColor:primaryColor}}
//       />
//       <Stack.Screen
//         name="privacypolicy"
//         component={PrivacyPolicy}
//         options={{headerShown: true, headerTitle: 'Privacy Policy ',headerTintColor:primaryColor}}
//       />
//     </Stack.Navigator>
//   );
// };

// export default AppNavigator;



import React from 'react';
import {createStackNavigator} from '@react-navigation/stack';
import SplashScreen from '../screens/SplashScreen';
import Login from '../screens/Login';
import Register from '../screens/Register';
import DocumentUpload from '../screens/DocumentUpload.jsx';

import Dashboard from '../screens/dashboard/Dashboard';
import Verification from '../screens/Verification';
import TermsConditions from '../screens/TermsConditions.jsx';
import { primaryColor } from '../utils/color.js';
import PrivacyPolicy from '../screens/PrivacyPolicy.jsx';

// Import other screens you need in your main app flow

const Stack = createStackNavigator();

const AppNavigator = () => {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="splash"
        component={SplashScreen}
        options={{headerShown: false}}
      />
      {/* <Stack.Screen name="login" component={Login} options={{ headerShown:false }} /> */}
      <Stack.Screen
        name="signin"
        component={Login}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="register"
        component={Register}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="verification"
        component={Verification}
        options={{headerShown: false}}
      />
         <Stack.Screen
        name="upload"
        component={DocumentUpload }
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="dashboard"
        component={Dashboard}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="termsconditions"
        component={TermsConditions}
        options={{headerShown: true, headerTitle: 'Terms & Conditions ',headerTintColor:primaryColor}}
      />
      <Stack.Screen
        name="privacypolicy"
        component={PrivacyPolicy}
        options={{headerShown: true, headerTitle: 'Privacy Policy ',headerTintColor:primaryColor}}
      />
    </Stack.Navigator>
  );
};

export default AppNavigator;