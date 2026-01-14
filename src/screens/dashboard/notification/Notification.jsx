import {
  SafeAreaView,
  View,
  Text,
  TouchableOpacity,
  FlatList,
  BackHandler,
  Dimensions
} from 'react-native';

import React, {useEffect, useState} from 'react';
import styles from './notification.js';
import {useFocusEffect, useNavigation} from '@react-navigation/native';
import ArrowBack from 'react-native-vector-icons/Ionicons.js';
import FilterIcon from '../../../assets/svg/FilterIcon.jsx';
import BackArrow from '../../../assets/svg/BackArrow.jsx';
import NotificationCard from '../../../components/common/NotificationCard.jsx';
import LoadingIndicator from '../../../components/common/LoadingIndicator.jsx';
import {primaryColor} from '../../../utils/color.js';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Notification APIs
import {getAllNotificationApi,clearAllNotificationsAPI} from '../../../api/Notification.jsx';
import {TimeConvert} from '../../../utils/TimeConvert.js';
import { DateConvert } from '../../../utils/DateConvert.js';


// Utility function to calculate font size based on device width
const { width: deviceWidth,height: deviceHeight } = Dimensions.get('window');
const baseWidth = 375; // Base width for standard scaling (iPhone 6/7/8)
const baseHeight = 667; // Base height for standard scaling (iPhone 6/7/8)
const scaleWidth = deviceWidth / baseWidth;
const scaleHeight = deviceHeight / baseHeight;
const scale = Math.min(scaleWidth, scaleHeight); // Use the smaller scale for better proportionality

const normalizeFontSize = (size) => {
  if (deviceWidth >= 768) { // Consider 768 as a breakpoint for tablets
    return Math.round(size * scale * 1); // Decrease size slightly for larger screens
  } else {
    return Math.round(size * scale); // Normal scaling for phones
  }
};


const Notification = ({route}) => {
  const [isLoading, setIsLoading] = useState(false);
  const navigation = useNavigation();
  
  const handleGoBack = () => {
    const routeName = route.params;
   
    if (routeName) {
      navigation.navigate(routeName.extraParam);
    } else {
      navigation.goBack();
      
    }
  };

  // =================== Get All Notification ================
  const [allNotificaiton, setAllNotification] = useState([]);
  const getAllNotificationFun = async () => {
    setIsLoading(true);
    const userID = await AsyncStorage.getItem('buyerID');
    const usermac = await AsyncStorage.getItem('usermac');
    const JWTToken = await AsyncStorage.getItem('JWTToken');
    const {statusCode, data} = await getAllNotificationApi({userID, usermac,JWTToken});
    if (statusCode === 200 && Array.isArray(data) && data.length >= 0) {
      setAllNotification(data);
      setIsLoading(false);
     
      
    } else {
      setIsLoading(false);
    }
  };
  // =================== End of Get All Notification ================

  const [buyerID, setBuyerID] = useState('');
  const [usermac, setUserMac] = useState('');
  useEffect(() => {
    getBuyerDatafrmLocalStorage = async () => {
      const buyerID = await AsyncStorage.getItem('buyerID');
      const usermac = await AsyncStorage.getItem('usermac');
      setBuyerID(buyerID);
      setUserMac(usermac);
    };
    getBuyerDatafrmLocalStorage();
  }, []);



  useFocusEffect(
    React.useCallback(() => {
      getAllNotificationFun();

      // Add the back button handler
       const onBackPress = () => {
        handleGoBack();
     
        return true; // Prevent default behavior
      };

      BackHandler.addEventListener('hardwareBackPress', onBackPress);

      return () => {
        BackHandler.removeEventListener('hardwareBackPress', onBackPress);
      };
    }, [route.params.extraParam]),
  );

  // Notification Screen update based on Close Cross Click
  const refreshNotifications = () => {
    getAllNotificationFun();
  };

  // End of Notification Screen update based on Close Cross Click

   // Clear All nofitication 
  const clearAllNotifications = async() => {
    const buyerID = await AsyncStorage.getItem('buyerID');
      const usermac = await AsyncStorage.getItem('usermac');
      const JWTToken = await AsyncStorage.getItem('JWTToken');
      const {data} = await clearAllNotificationsAPI({buyerID,usermac,JWTToken});

      if(data){
        refreshNotifications();
      }else{
        console.log("not deleted notifications")
      }

  }

  return (
    <SafeAreaView style={{flex: 0.99}}>
      <View style={styles.searchArea}>
      <TouchableOpacity onPress={handleGoBack} style={styles.backContainer}>
            <View style={styles.backWrapper}>
              {/* <BackArrow /> */}
              {/* <Text style={[styles.backArrow]}>Back</Text> */}
              <ArrowBack name="arrow-back" size={normalizeFontSize(25)} color={primaryColor} />
            </View>
          </TouchableOpacity>
        <View style={styles.carDetailsArea}>
          <Text style={[styles.liveCarText,{fontSize:normalizeFontSize(12)}]}>Notifications</Text>
        </View>
        <View style={{marginRight: 11}}></View>
      </View>

      <View style={styles.notificationTop}>
        <Text
          style={{fontSize: normalizeFontSize(10), color: 'black', fontFamily: 'Poppins-Regular'}}>
          You have {allNotificaiton.length} unread notifications
        </Text>
         <TouchableOpacity onPress={()=>clearAllNotifications()} style={{}}>
          <Text style={{color:'#000',fontSize:13}}>Clear All</Text>
        </TouchableOpacity>
       
      </View>

      <LoadingIndicator visible={isLoading} />
      {!isLoading && (
        <FlatList
          data={allNotificaiton}
          keyExtractor={(item, index) => index.toString()}
          renderItem={({item}) => (
            <NotificationCard
              title={item.notificationTitle}
              time={TimeConvert(item.dateEntered)}
              date={DateConvert(item.dateEntered)}
              description={item.notificationMessage}
              notificationID={item.notificationID}
              statusID={item.statusID}
              buyerID={buyerID}
              usermac={usermac}
              refreshNotifications={refreshNotifications}
            />
          )}
          ListEmptyComponent={() => (
            <Text
              style={{
                color: 'black',
                fontSize: normalizeFontSize(12),
                textAlign: 'center',
                fontFamily: 'Poppins-Regular',
                display:'flex',
                justifyContent:'center',
                alignItems:'center',
                marginTop:100
              }}>
              There is no New Notifications
            </Text>
          )}
        />
      )}
    </SafeAreaView>
  );
};

// Add navigationOptions to hide bottom tab navigator
Notification.options = {
  tabBarVisible: false,
};

export default Notification;
