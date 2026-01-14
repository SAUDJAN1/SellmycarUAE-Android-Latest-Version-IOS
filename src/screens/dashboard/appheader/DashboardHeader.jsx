

import {
  View,
  Text,
  SafeAreaView,
  Image,
  TouchableOpacity,
  Modal,
  Dimensions,
} from 'react-native';
import React, {useState} from 'react';
import LogoSvg from '../../../assets/svg/DashboardLogo.jsx';
import NotificatoinIcon from '../../../assets/svg/NotificationIcon.jsx';
import styles from './dashboardheader.js';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {useFocusEffect, useNavigation} from '@react-navigation/native';
import {InActivate_UserLog, getBusinessDocuments} from '../../../api/UserProfile.jsx';
import {getCountSeenNotification} from '../../../api/Notification.jsx'
import Support from '../home/homeCommon/Support.jsx';

// Icons
import Setting from '../../../assets/svg/SettingIcon.jsx';
import SupportIcon from '../../../assets/svg/SupportIcon.jsx';
import MultiUsers from 'react-native-vector-icons/FontAwesome6.js';
import FeedBackIcon from '../../../assets/svg/FeedBackIcon.jsx';
import Profile from '../../../assets/svg/NameIcon.jsx';
import RightArrow from '../../../assets/svg/RightArrow.jsx';
import LogoutArrow from '../../../assets/svg/LogoutArrow.jsx';
import CloseIcon from 'react-native-vector-icons/AntDesign.js';
import ProfileIcon from 'react-native-vector-icons/FontAwesome6.js';
import ChangePasswordIcon from 'react-native-vector-icons/MaterialIcons.js';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons.js';
import {notificationColor} from '../../../utils/color.js';

// Utility function to calculate font size based on device width
const {width: deviceWidth, height: deviceHeight} = Dimensions.get('window');
const baseWidth = 375;
const baseHeight = 667;
const scaleWidth = deviceWidth / baseWidth;
const scaleHeight = deviceHeight / baseHeight;
const scale = Math.min(scaleWidth, scaleHeight);

const normalizeFontSize = size => {
  if (deviceWidth >= 768) {
    return Math.round(size * scale * 1);
  } else {
    return Math.round(size * scale);
  }
};

const normalizeChartSize = size => {
  if (deviceWidth >= 768) {
    return Math.round(size * scale * 1);
  } else {
    return Math.round(size * scale);
  }
};

const DashboardHeader = () => {
  const [modalVisible, setModalVisible] = useState(false);
  const [modalVisible1, setModalVisible1] = useState(false);
  const [count, setCount] = useState(0);
  const [buyerName, setBuyerName] = useState('');
// 'none' = No documents, 'pending' = Documents uploaded waiting review, 'verified' = Approved
const [documentStatus, setDocumentStatus] = useState('none');

  const getCountSeenNotificationFun = async () => {
    const userID = await AsyncStorage.getItem('buyerID');
    const usermac = await AsyncStorage.getItem('usermac');
    const buyerName = await AsyncStorage.getItem('buyerName');
    const JWTToken = await AsyncStorage.getItem('JWTToken');
    setBuyerName(buyerName);
    const {statusCode, data} = await getCountSeenNotification({
      userID,
      usermac,
      JWTToken,
    });

    if (statusCode === 200 && data > 0) {
      setCount(data);
    } else {
      setCount(0);
    }
  };

// ========== Fetch Document Status Function ==========
const getDocumentStatusFun = async () => {
  try {
    const bussinessID = await AsyncStorage.getItem('bussinessID');
    const JWTToken = await AsyncStorage.getItem('JWTToken');
    const isApproved = await AsyncStorage.getItem('isApproved');
    
    if (!JWTToken || !bussinessID) {
      setDocumentStatus('none');
      return;
    }

    // Check if business is approved (from login)
    if (isApproved === 'true') {
      setDocumentStatus('verified');
      return;
    }

    // Call API to check if documents are uploaded
    const result = await getBusinessDocuments({
      businessID: parseInt(bussinessID, 10),
      JWTToken,
    });

    console.log('=== DOCUMENT STATUS CHECK ===');
    console.log('Documents count:', result.data?.length || 0);

    if (result.statusCode === 200 && result.data && result.data.length > 0) {
      // Documents uploaded but not approved yet
      setDocumentStatus('pending');
    } else {
      // No documents uploaded
      setDocumentStatus('none');
    }
    
  } catch (error) {
    console.error('Error fetching document status:', error);
    setDocumentStatus('none');
  }
};
  useFocusEffect(
    React.useCallback(() => {
      getCountSeenNotificationFun();
      getDocumentStatusFun(); // Fetch document status

      const intervalId = setInterval(() => {
        getCountSeenNotificationFun();
      }, 60000);

      return () => clearInterval(intervalId);
    }, []),
  );

  const logout = async () => {
    try {
      const buyerIDString = await AsyncStorage.getItem('buyerID');
      const buyerID = parseInt(buyerIDString, 10);
      const usermac = await AsyncStorage.getItem('usermac');
      const {data} = await InActivate_UserLog({buyerID, usermac});
      await AsyncStorage.multiRemove([
        'buyerID',
        'userID',
        'usermac',
        'buyerName',
        'buyerPhone',
        'bussinessName',
        'JWTToken',
      ]);
      navigation.navigate('signin');
    } catch (error) {
      console.error('Error clearing AsyncStorage:', error);
    }
  };

  const getColorForChar = char => {
    const colorMap = {
      A: '#FF5733',
      B: '#c3cF57',
      C: '#3357FF',
      D: '#FF33A5',
      E: '#FF8333',
      F: '#33FFF5',
      G: '#FF33D4',
      H: '#3383FF',
      I: '#A533FF',
      J: '#33FF8D',
      K: '#FF5733',
      L: '#33FF57',
      M: '#3357FF',
      N: '#FF33A5',
      O: '#FF8333',
      P: '#33FFF5',
      Q: '#FF33D4',
      R: '#3383FF',
      S: '#A533FF',
      T: '#33FF8D',
      U: '#FF5733',
      V: '#33FF57',
      W: '#3357FF',
      X: '#FF33A5',
      Y: '#FF8333',
      Z: '#33FFF5',
      default: 'gray',
    };
    return colorMap[char.toUpperCase()] || colorMap['default'];
  };

  const firstChar = buyerName?.slice(0, 2).toUpperCase() ?? '';
  const backgroundColor = getColorForChar(firstChar);
  const navigation = useNavigation();

  return (
    <>
      <View style={styles.container}>
        <View
          style={{
            display: 'flex',
            justifyContent: 'flex-start',
            alignItems: 'flex-start',
          }}>
          <LogoSvg style={styles.logoImage} />
        </View>
        <View>
          <View style={styles.profileArea}>
            <TouchableOpacity
              activeOpacity={0.9}
              onPress={() => setModalVisible(true)}>
              <View
                style={[
                  styles.notificationBox,
                  {
                    width: normalizeChartSize(45),
                    height: normalizeChartSize(45),
                  },
                ]}>
                <Setting />
              </View>
            </TouchableOpacity>

            <TouchableOpacity
              activeOpacity={0.9}
              onPress={() =>
                navigation.navigate('notification', {extraParam: 'Home'})
              }>
              <View
                style={[
                  styles.notificationBox,
                  {
                    width: normalizeChartSize(45),
                    height: normalizeChartSize(45),
                  },
                ]}>
                {count > 0 ? (
                  count > 99 ? (
                    <Text style={styles.notificationCount1}>{99}+</Text>
                  ) : (
                    <Text style={styles.notificationCount}>{count}</Text>
                  )
                ) : null}
                <NotificatoinIcon />
              </View>
            </TouchableOpacity>

            <TouchableOpacity
              activeOpacity={0.9}
              onPress={() => setModalVisible1(true)}>
              <View
                style={[
                  styles.notificationBox,
                  {
                    backgroundColor: notificationColor,
                    width: normalizeChartSize(45),
                    height: normalizeChartSize(45),
                  },
                ]}>
                <Text
                  style={{
                    color: '#fff',
                    fontWeight: '700',
                    fontSize: normalizeChartSize(15),
                  }}>
                  {firstChar}
                </Text>
              </View>
            </TouchableOpacity>
          </View>
        </View>
      </View>

      {/* Settings Modal */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(!modalVisible)}>
        <View style={styles.modalView}>
          <View style={styles.settingsHeader}>
            <Text style={[styles.modalText, {fontSize: normalizeFontSize(15)}]}>
              Settings
            </Text>
            <TouchableOpacity onPress={() => setModalVisible(!modalVisible)}>
              <Text style={styles.modalText}>
                <CloseIcon name="closecircleo" size={normalizeFontSize(25)} />
              </Text>
            </TouchableOpacity>
          </View>
          <View style={styles.supportWrapper}>
            <Support
              icon={
                <MultiUsers
                  name="users"
                  size={normalizeFontSize(20)}
                  style={{marginTop: normalizeFontSize(5)}}
                  color="#575757"
                />
              }
              title="Users"
              desc="You can add New User to your business"
              pressName="Users"
              closedModel={setModalVisible}
            />
            <Support
              icon={<SupportIcon />}
              title="Help And Support"
              desc="SellmycarBH customer help & support area"
              pressName="helpcenter"
              closedModel={setModalVisible}
            />
            <Support
              icon={<FeedBackIcon />}
              title="Feedback"
              desc="Help us improve"
              pressName="feedback"
              closedModel={setModalVisible}
            />
          </View>
        </View>
      </Modal>

      {/* Profile Modal */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible1}
        onRequestClose={() => setModalVisible1(!modalVisible1)}>
        <View style={styles.modalView}>
          <View style={styles.settingsHeader}>
            <Text style={[styles.modalText, {fontSize: normalizeFontSize(15)}]}>
              User Account
            </Text>
            <TouchableOpacity onPress={() => setModalVisible1(!modalVisible1)}>
              <Text style={styles.modalText}>
                <CloseIcon name="closecircleo" size={normalizeFontSize(25)} />
              </Text>
            </TouchableOpacity>
          </View>

          <View
            style={[
              styles.supportWrapper,
              {
                backgroundColor: '#fff',
                width: '80%',
                display: 'flex',
                justifyContent: 'space-between',
                flexDirection: 'row',
                alignItems: 'center',
                borderColor: '#f1f1f1',
                borderWidth: 0.5,
                marginTop: 0,
                borderRadius: 15,
                elevation: 2,
                gap: 5,
                padding: 0,
              },
            ]}>
            <TouchableOpacity
              onPress={() => {
                setModalVisible1(false);
                navigation.navigate('Profile');
              }}>
              <View
                style={{
                  display: 'flex',
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  padding: 5,
                  borderRadius: 5,
                  width: '100%',
                }}>
                <View
                  style={{
                    display: 'flex',
                    flexDirection: 'row',
                    justifyContent: 'center',
                    padding: 8,
                    gap: 5,
                    borderRadius: 5,
                  }}>
                  <ProfileIcon
                    name="user-tie"
                    size={normalizeFontSize(15)}
                    style={{color: '#000'}}
                  />
                  <Text
                    style={{color: '#000', fontSize: normalizeFontSize(11)}}>
                    Edit Profile
                  </Text>
                </View>
                <View style={{marginRight: 10}}>
                  <RightArrow />
                </View>
              </View>
            </TouchableOpacity>
          </View>

          <View
            style={[
              styles.supportWrapper,
              {
                backgroundColor: '#fff',
                width: '80%',
                display: 'flex',
                justifyContent: 'space-between',
                flexDirection: 'row',
                alignItems: 'center',
                borderColor: '#f1f1f1',
                borderWidth: 0.5,
                marginTop: 0,
                borderRadius: 15,
                elevation: 2,
                gap: 5,
                padding: 3,
              },
            ]}>
            <TouchableOpacity
              onPress={() => {
                setModalVisible1(false);
                navigation.navigate('ChangePassword');
              }}>
              <View
                style={{
                  display: 'flex',
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  padding: 5,
                  borderRadius: 5,
                  width: '100%',
                }}>
                <View
                  style={{
                    display: 'flex',
                    flexDirection: 'row',
                    justifyContent: 'center',
                    padding: 8,
                    gap: 5,
                    borderRadius: 5,
                  }}>
                  <ChangePasswordIcon
                    name="password"
                    size={normalizeFontSize(15)}
                    style={{color: '#000'}}
                  />
                  <Text
                    style={{color: '#000', fontSize: normalizeFontSize(11)}}>
                    Change Password
                  </Text>
                </View>
                <View style={{marginRight: 10}}>
                  <RightArrow />
                </View>
              </View>
            </TouchableOpacity>
          </View>

          <View
            style={[
              styles.supportWrapper,
              {
                backgroundColor: '#fff',
                width: '80%',
                display: 'flex',
                justifyContent: 'space-between',
                flexDirection: 'row',
                alignItems: 'center',
                borderColor: '#f1f1f1',
                borderWidth: 0.5,
                marginTop: 0,
                borderRadius: 15,
                elevation: 2,
                gap: 5,
                padding: 3,
              },
            ]}>
            <TouchableOpacity
              onPress={() => {
                setModalVisible1(false);
                logout();
              }}>
              <View
                style={{
                  display: 'flex',
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  padding: 5,
                  borderRadius: 5,
                  width: '100%',
                }}>
                <View
                  style={{
                    display: 'flex',
                    flexDirection: 'row',
                    justifyContent: 'center',
                    padding: 8,
                    gap: 5,
                    borderRadius: 5,
                  }}>
                  <LogoutArrow />
                  <Text
                    style={{color: '#FF6969', fontSize: normalizeFontSize(11)}}>
                    Log Out
                  </Text>
                </View>
                <View style={{marginRight: 10}}>
                  <RightArrow />
                </View>
              </View>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* ========== Welcome Message with Document Status ========== */}
      <View style={styles.welcomeMsg}>
  <View
    style={{
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      width: '100%',  // ADD THIS - Makes space-between work
    }}>

    <Text
      style={[
        styles.textBrown,
        styles.welcomeText,
        {
          fontFamily: 'Poppins-Medium',
          marginTop: 5,
          fontSize: normalizeFontSize(14),
        },
      ]}>
      WELCOME{' '}
      <Text style={{color: '#575757', fontFamily: 'Poppins-Medium'}}>
        {buyerName ? buyerName : 'No Name'}
      </Text>
    </Text>

   {/* Right Side - Document Status Badge */}
{documentStatus === 'verified' ? (
  // ✅ VERIFIED - Business approved
  <View
    style={{
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: '#E8F5E9',
      paddingHorizontal: 12,
      paddingVertical: 6,
      borderRadius: 20,
      borderWidth: 1,
      borderColor: '#4CAF50',
    }}>
    <MaterialIcons
      name="verified"
      size={normalizeFontSize(14)}
      color="#4CAF50"
    />
    <Text
      style={{
        marginLeft: 5,
        fontSize: normalizeFontSize(10),
        fontFamily: 'Poppins-Medium',
        color: '#4CAF50',
      }}>
      Verified
    </Text>
  </View>
) : documentStatus === 'pending' ? (
  // ⏳ PENDING - Documents uploaded, waiting for review
  <TouchableOpacity
    activeOpacity={0.8}
    onPress={() => navigation.navigate('upload')}
    style={{
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: '#FFF3E0',
      paddingHorizontal: 12,
      paddingVertical: 6,
      borderRadius: 20,
      borderWidth: 1,
      borderColor: '#FF9800',
    }}>
    <MaterialIcons
      name="hourglass-empty"
      size={normalizeFontSize(14)}
      color="#FF9800"
    />
    <Text
      style={{
        marginLeft: 5,
        fontSize: normalizeFontSize(10),
        fontFamily: 'Poppins-Medium',
        color: '#FF9800',
      }}>
      Pending
    </Text>
  </TouchableOpacity>
) : (
  // ❌ NONE - No documents uploaded
  <TouchableOpacity
    activeOpacity={0.8}
    onPress={() => navigation.navigate('upload')}
    style={{
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: '#FFEBEE',
      paddingHorizontal: 12,
      paddingVertical: 6,
      borderRadius: 20,
      borderWidth: 1,
      borderColor: '#F44336',
    }}>
    <MaterialIcons
      name="error-outline"
      size={normalizeFontSize(14)}
      color="#F44336"
    />
    <Text
      style={{
        marginLeft: 5,
        fontSize: normalizeFontSize(10),
        fontFamily: 'Poppins-Medium',
        color: '#F44336',
      }}>
      Upload Docs
    </Text>
  </TouchableOpacity>
)}
  </View>
</View>
    </>
  );
};

export default DashboardHeader;
