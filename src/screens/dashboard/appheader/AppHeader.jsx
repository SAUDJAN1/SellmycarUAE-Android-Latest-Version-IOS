import {View, Text, SafeAreaView, Image, TouchableOpacity} from 'react-native';
import React, {useState, useEffect} from 'react';
import AppLogo from '../../../assets/svg/AppLogo.jsx';
import NotificatoinIcon from '../../../assets/svg/NotificationIcon.jsx';
import styles from './appheader.js';
import {useFocusEffect, useNavigation} from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {getCountSeenNotification} from '../../../api/Notification.jsx';
const AppHeader = ({compName}) => {
  const [count, setCount] = useState(0);
 
  const getCountSeenNotificationFun = async () => {
    const userID = await AsyncStorage.getItem('buyerID');
    const usermac = await AsyncStorage.getItem('usermac');
    const JWTToken = await AsyncStorage.getItem('JWTToken');
    const {statusCode, data} = await getCountSeenNotification({
      userID,
      usermac,
      JWTToken
    });
    
    if (statusCode === 200 && data > 0) {
      setCount(data);
     
    } else {
      setCount(0);
    }
  };

  // Call one Time
  useEffect(() => {
    getCountSeenNotificationFun();
  }, []);


  useFocusEffect(
    React.useCallback(() => {
      getCountSeenNotificationFun();
     
    }, []),
  );
  const navigation = useNavigation();
  return (
    <>
      <View style={styles.container}>
        <View>
          <AppLogo style={styles.logoImage} />
        </View>
        <View>
          <View style={styles.profileArea}>
          {count > 0 ? (
              count > 99 ? (
                <Text style={styles.notificationCount1}>{99}+</Text>
              ) : (
                <Text style={styles.notificationCount}>{count}</Text>
              )
            ) : null}
            <TouchableOpacity
              onPress={() => navigation.navigate('notification',{extraParam: compName})}>
              <View style={styles.notificationBox}>
                <NotificatoinIcon style={styles.notificationImg} />
                
              </View>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </>
  );
};

export default AppHeader;
