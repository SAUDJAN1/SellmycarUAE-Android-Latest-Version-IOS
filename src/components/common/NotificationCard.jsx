import {
  View,
  Text,
  TouchableOpacity,
  StatusBar,
  Dimensions,
} from 'react-native';
import React, {useEffect, useState} from 'react';
import styles from './notificationcard.js';
import {UpdateNotificationStatus} from '../../api/Notification.jsx';
import {useFocusEffect, useNavigation} from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import CloseIcon from 'react-native-vector-icons/AntDesign.js';
import {primaryColor} from '../../utils/color.js';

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
    return Math.round(size * scale * 0.8); // Decrease size slightly for larger screens
  } else {
    return Math.round(size * scale); // Normal scaling for phones
  }
};
const hideBidderName = text => {
  if (!text) return text;
  // This replaces any name before "has placed" or "placed" with "A bidder"
  return text.replace(
    /^[\w\s]+(?=\s+(has placed|placed|has bid|bid))/i,
    'A bidder',
  );
};

const NotificationCard = ({
  index,
  title,
  time,
  date,
  description,
  notificationID,
  statusID,
  buyerID,
  usermac,
  refreshNotifications,
}) => {
  const navigation = useNavigation();
  const handleNotificationMessage = async () => {
    const JWTToken = await AsyncStorage.getItem('JWTToken');
    const {statusCode, data} = await UpdateNotificationStatus({
      notificationID,
      buyerID,
      usermac,
      JWTToken,
    });

    if (statusID == 1) {
      navigation.navigate('Live Cars');
    } else if (statusID == 2 || statusID == 3) {
      navigation.navigate('Bids');
    } else if (statusID == 4) {
      navigation.navigate('Bids');
    } else if (statusID == 5) {
      navigation.navigate('Bids');
    } else if (statusID == 7 || statusID == 8 || statusID == 9) {
      navigation.navigate('Purchased');
    } else if (statusID == 10) {
      navigation.navigate('lostbids');
    }
  };

  const handleNotificationMessageClosed = async () => {
    const JWTToken = await AsyncStorage.getItem('JWTToken');
    const {statusCode, data} = await UpdateNotificationStatus({
      notificationID,
      buyerID,
      usermac,
      JWTToken,
    });
    refreshNotifications();
  };

  // End of Click on Close Icon

  return (
    <TouchableOpacity onPress={handleNotificationMessage}>
      <View style={styles.notificationCard} key={index}>
        <View style={styles.notificationInner}>
          <View
            style={{width: '62%', display: 'flex', justifyContent: 'center'}}>
            <Text
              style={[
                styles.textBlack,
                {
                  fontSize: normalizeFontSize(10),
                  fontWeight: '600',
                  fontFamily: 'Poppins-Medium',
                },
              ]}>
              {title}
            </Text>
          </View>
          <View style={{width: '28%'}}>
            <Text
              style={[
                styles.textGray,
                {
                  fontSize: normalizeFontSize(8),
                  fontFamily: 'Poppins-Medium',
                  textAlign: 'center',
                },
              ]}>
              {date} &nbsp; {time}
            </Text>
          </View>
          <View style={{width: '8%'}}>
            <TouchableOpacity onPress={handleNotificationMessageClosed}>
              <Text
                style={[
                  styles.textGray,
                  {
                    fontSize: normalizeFontSize(8),
                    backgroundColor: primaryColor,
                    color: 'white',
                    borderRadius: 5,
                    padding: 3,
                    textAlign: 'center',
                  },
                ]}>
                <CloseIcon name="close" size={normalizeFontSize(18)} />
              </Text>
            </TouchableOpacity>
          </View>
        </View>
        <View style={styles.notificationData}>
          <Text
            style={[
              styles.textBlack,
              {
                fontSize: normalizeFontSize(9),
                fontFamily: 'Poppins-Regular',
                marginTop: 2,
              },
            ]}>
            {hideBidderName(description)}
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  );
};

export default NotificationCard;
