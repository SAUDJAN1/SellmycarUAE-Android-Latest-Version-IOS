import {Alert,BackHandler,Dimensions} from 'react-native';
import React,{useEffect} from 'react';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import {
  useNavigation,
  useRoute,
  getFocusedRouteNameFromRoute,
} from '@react-navigation/native';
import Search from './search/Search.jsx';
import LiveCar from './livecar/LiveCar.jsx';
import Home from './home/Home.jsx';
import Bids from './bids/Bids.jsx';
import Purchased from './purchases/Purchased.jsx';
import LostBids from './lostBids/LostBids.jsx';
import Notification from './notification/Notification.jsx';
import HelpCenter from './helpCenter/HelpCenter.jsx';
import FeedBack from './feedback/FeedBack.jsx';
import Languages from './languages/Languages.jsx';
import FilterScreen from './filter/FilterScreen.jsx';
import CarDetails from './cardetails/CarDetails.jsx';
import Timer from '../../utils/Timer.jsx';
import Register from '../Register.jsx';
import Verification from '../Verification.jsx';
import ChangePassword from './passwordChange/ChangePassword.jsx';
import Profile from '../dashboard/profile/Profile.jsx';
import Users from '../dashboard/users/Users.jsx';

import HomeWhite from '../../assets/svg/HomeWhite.jsx';
import HomeBlack from '../../assets/svg/HomeBlack.jsx';
import SearchWhite from '../../assets/svg/SearchWhite.jsx';
import SearchBlack from '../../assets/svg/SearchBlack.jsx';
import LiveCarWhite from '../../assets/svg/LiveCarWhite.jsx';
import LiveCarBlack from '../../assets/svg/LiveCarBlack.jsx';
import BidWhite from '../../assets/svg/BidWhite.jsx';
import BidBlack from '../../assets/svg/BidBlack.jsx';

import {bgColor, primaryColor} from '../../utils/color';
import CustomTabBarButton from './CustomTabBarButton'; // Adjust the path as necessary
import PurchasedDetails from './cardetails/PurchasedDetails.jsx';
import BidDetails from './cardetails/BidDetails.jsx';
const Bottom = createBottomTabNavigator();

// Utility function to calculate font size based on device width
const {width: deviceWidth, height: deviceHeight} = Dimensions.get('window');
const baseWidth = 375; // Base width for standard scaling (iPhone 6/7/8)
const baseHeight = 667; // Base height for standard scaling (iPhone 6/7/8)
const scaleWidth = deviceWidth / baseWidth;
const scaleHeight = deviceHeight / baseHeight;
const scale = Math.min(scaleWidth, scaleHeight); // Use the smaller scale for better proportionality

const normalizeFontSize = size => {
  if (deviceWidth >= 768) {
    // Consider 768 as a breakpoint for tablets
    return Math.round(size * scale * 1); // Decrease size slightly for larger screens
  } else {
    return Math.round(size * scale); // Normal scaling for phones
  }
};

// Utility function to calculate chart size based on device dimensions
const normalizeChartSize = size => {
  if(deviceWidth >= 768){
  return Math.round(size * scale * 1);
  }else{
    return Math.round(size * scale);
  }
};


const Dashboard = ({navigation}) => {
  const route = useRoute();
  const navigationState = navigation.getState();
 
  const getCurrentRouteName = () => {
    if (navigationState) {
      const currentTabIndex = navigationState.index;
      const currentTabRoute = navigationState.routes[currentTabIndex];
      const nestedRoute =
        getFocusedRouteNameFromRoute(currentTabRoute) || currentTabRoute.name;
      return nestedRoute;
    }
    return null;
  };

  useEffect(() => {
    const backAction = () => {
      const currentRouteName = getCurrentRouteName();
   
      if (currentRouteName === 'Home' || currentRouteName === 'dashboard') {
        Alert.alert('Hold on!', 'Are you sure you want to exit?', [
          {
            text: 'Cancel',
            onPress: () => null,
            style: 'cancel',
          },
          {text: 'YES', onPress: () => BackHandler.exitApp()},
        ]);
        return true;
      } 
     
      return false;
    };

    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      backAction,
    );

    return () => backHandler.remove();
  }, [navigationState]);
  return (
    <>
      <Bottom.Navigator
        screenOptions={({route}) => ({
          tabBarIcon: ({focused, color, size}) => {
            const icons = {
              Home: focused ? <HomeWhite /> : <HomeBlack />,
              Search: focused ? <SearchWhite /> : <SearchBlack />,
              'Live Cars': focused ? <LiveCarWhite /> : <LiveCarBlack />,
              Bids: focused ? <BidWhite /> : <BidBlack />,
              Purchased: focused ? <BidWhite /> : <BidBlack />,
              lostbids: focused ? <BidWhite /> : <BidBlack />,
              CarDetails: focused ? <BidWhite /> : <BidBlack />,
              BidDetails: focused ? <BidWhite /> : <BidBlack />,
              PurchasedDetails: focused ? <BidWhite /> : <BidBlack />,
              Notification: focused ? <BidWhite /> : <BidBlack />,
              HelpCenter: focused ? <BidWhite /> : <BidBlack />,
              FilterScreen: focused ? <BidWhite /> : <BidBlack />,
              timer: focused ? <BidWhite /> : <BidBlack />,
              register: focused ? <BidWhite /> : <BidBlack />,
              verification: focused ? <BidWhite /> : <BidBlack />,
              ChangePassword: focused ? <BidWhite /> : <BidBlack />,
              Profile: focused ? <BidWhite /> : <BidWhite />,
              Users: focused ? <BidWhite /> : <BidWhite />,
            };
            return icons[route.name];
          },
          tabBarActiveBackgroundColor: primaryColor,
          tabBarActiveTintColor: 'white',
          tabBarInactiveTintColor: 'black',
          tabBarStyle: {
            backgroundColor: '#fff',
            borderTopRightRadius: 18,
            borderTopLeftRadius: 18,
            minHeight:normalizeChartSize(45)
          },
          tabBarIconStyle: {
            marginBottom: -10,
          },
        })}>
        <Bottom.Screen
          name="Home"
          component={Home}
          options={{
            headerShown: false,
            tabBarLabelStyle: {fontSize: normalizeFontSize(10), marginBottom: 5},
            tabBarButton: props => <CustomTabBarButton {...props} />,
          }}
        />
        <Bottom.Screen
          name="Search"
          component={Search}
          options={{
            headerShown: false,
            tabBarButton: props => null,
            tabBarLabelStyle: {fontSize: 10, marginBottom: 5},
            tabBarStyle: {display: 'none'},
          }}
        />
        <Bottom.Screen
          name="Live Cars"
          component={LiveCar}
          options={{
            headerShown: false,
            tabBarLabelStyle: {fontSize: normalizeFontSize(10), marginBottom: 5},
            tabBarButton: props => <CustomTabBarButton {...props} />,
          }}
        />
        <Bottom.Screen
          name="Bids"
          component={Bids}
          options={{
            headerShown: false,
            tabBarLabelStyle: {fontSize: normalizeFontSize(10), marginBottom: 5},
            tabBarButton: props => <CustomTabBarButton {...props} />,
          }}
        />
        <Bottom.Screen
          name="Purchased"
          component={Purchased}
          options={{
            headerShown: false,
            tabBarLabelStyle: {fontSize: normalizeFontSize(10), marginBottom: 5},
            tabBarButton: props => <CustomTabBarButton {...props} />,
          }}
        />
        <Bottom.Screen
          name="lostbids"
          component={LostBids}
          options={{
            headerShown: false,
            tabBarButton: props => null,
            tabBarLabelStyle: {fontSize: normalizeFontSize(10), marginBottom: 5},
          }}
        />
        <Bottom.Screen
          name="cardetails"
          component={CarDetails}
          options={{
            headerShown: false,
            tabBarButton: props => null,
            tabBarLabelStyle: {fontSize: normalizeFontSize(10), marginBottom: 5},
            tabBarStyle: {display: 'none'},
          }}
        />
         <Bottom.Screen
          name="biddetails"
          component={BidDetails}
          options={{
            headerShown: false,
            tabBarButton: props => null,
            tabBarLabelStyle: {fontSize: normalizeFontSize(10), marginBottom: 5},
            tabBarStyle: {display: 'none'},
          }}
        />
         <Bottom.Screen
          name="PurchasedDetails"
          component={PurchasedDetails}
          options={{
            headerShown: false,
            tabBarButton: props => null,
            tabBarLabelStyle: {fontSize: normalizeFontSize(10), marginBottom: 5},
            tabBarStyle: {display: 'none'},
          }}
        />
        <Bottom.Screen
          name="notification"
          component={Notification}
          options={{
            headerShown: false,
            tabBarButton: props => null,
            tabBarLabelStyle: {fontSize: normalizeFontSize(10), marginBottom: 5},
            tabBarStyle: {display: 'none'},
          }}
        />
        <Bottom.Screen
          name="helpcenter"
          component={HelpCenter}
          options={{
            headerShown: false,
            tabBarButton: props => null,
            tabBarLabelStyle: {fontSize: normalizeFontSize(10), marginBottom: 5},
            tabBarStyle: {display: 'none'},
          }}
        />
        <Bottom.Screen
          name="feedback"
          component={FeedBack}
          options={{
            headerShown: false,
            tabBarButton: props => null,
            tabBarLabelStyle: {fontSize: normalizeFontSize(10), marginBottom: 5},
            tabBarStyle: {display: 'none'},
          }}
        />
        <Bottom.Screen
          name="ChangePassword"
          component={ChangePassword}
          options={{
            headerShown: false,
            tabBarButton: props => null,
            tabBarLabelStyle: {fontSize: normalizeFontSize(10), marginBottom: 5},
            tabBarStyle: {display: 'none'},
          }}
        />
        <Bottom.Screen
          name="language"
          component={Languages}
          options={{
            headerShown: false,
            tabBarButton: props => null,
            tabBarLabelStyle: {fontSize: normalizeFontSize(10), marginBottom: 5},
            tabBarStyle: {display: 'none'},
          }}
        />
        <Bottom.Screen
          name="FilterScreen"
          component={FilterScreen}
          options={{
            headerShown: false,
            tabBarButton: props => null,
            tabBarLabelStyle: {fontSize: normalizeFontSize(10), marginBottom: 5},
            tabBarStyle: {display: 'none'},
          }}
        />
        <Bottom.Screen
          name="timer"
          component={Timer}
          options={{
            headerShown: false,
            tabBarButton: props => null,
            tabBarLabelStyle: {fontSize: normalizeFontSize(10), marginBottom: 5},
            tabBarStyle: {display: 'none'},
          }}
        />
        <Bottom.Screen
          name="register"
          component={Register}
          options={{
            headerShown: false,
            tabBarButton: props => null,
            tabBarLabelStyle: {fontSize: normalizeFontSize(10), marginBottom: 5},
            tabBarStyle: {display: 'none'},
          }}
        />
        <Bottom.Screen
          name="verification"
          component={Verification}
          options={{
            headerShown: false,
            tabBarButton: props => null,
            tabBarLabelStyle: {fontSize: normalizeFontSize(10), marginBottom: 5},
            tabBarStyle: {display: 'none'},
          }}
        />
        <Bottom.Screen
          name="Profile"
          component={Profile}
          options={{
            headerShown: false,
            tabBarButton: props => null,
            tabBarLabelStyle: {fontSize: normalizeFontSize(10), marginBottom: 5},
          }}
        />
        <Bottom.Screen
          name="Users"
          component={Users}
          options={{
            headerShown: false,
            tabBarButton: props => null,
            tabBarLabelStyle: {fontSize: normalizeFontSize(10), marginBottom: 5},
          }}
        />
      </Bottom.Navigator>
    </>
  );
};

export default Dashboard;
