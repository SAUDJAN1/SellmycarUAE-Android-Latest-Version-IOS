

import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Alert,
  Dimensions,
  ActivityIndicator,
  Modal,
  ToastAndroid,
  Platform,
} from 'react-native';
import React, {useEffect, useState} from 'react';
import {useNavigation} from '@react-navigation/native';
import CircleIcon from 'react-native-vector-icons/Octicons.js';
import Icon from 'react-native-vector-icons/FontAwesome';
import styles from '../styles/registerLogin.js';
import CustomInput from '../components/common/CustomInput.jsx';
import LinearGradient from 'react-native-linear-gradient';
import messaging from '@react-native-firebase/messaging';

import {useFocusEffect} from '@react-navigation/native';

// Mac Address Get
import DeviceInfo from 'react-native-device-info';

// Local Storage
import AsyncStorage from '@react-native-async-storage/async-storage';

// User Profile API
import {userLogin, addUserLog, forgotPasswordAPI, getBusinessDocuments} from '../api/UserProfile.jsx';
import LoginHeader from '../components/common/LoginHeader.jsx';

import EmailIcon from '../assets/svg/EmailIcon.jsx';
import PasswordIcon from '../assets/svg/PasswordIcon.jsx';
import {primaryColor} from '../utils/color.js';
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
  if (deviceWidth >= 768) {
    return Math.round(size * scale * 1);
  } else {
    return Math.round(size * scale);
  }
};

const Login = () => {
  const navigation = useNavigation();

  // remember me State
  const [isChecked, setIsChecked] = useState(false);

  // Loading Modal
  const [showModal, setShowModal] = useState(false);

  // Forgot Password Modal
  const [forgotPasswordModal, setForgotPasswordModal] = useState(false);

  // Remember me checkbox
  const toggleCheckbox = () => {
    setIsChecked(!isChecked);
  };

  // Sign Up Input Field data getting here

  const [email, setEmail] = useState('');
  const [verifyEmail, setVerifyEmail] = useState(false);

  const [password, setPassword] = useState('');

  // mac address state
  const [usermac, setUserMac] = useState('notdetected');

  // token state
  const [token, setToken] = useState('Not get token');

  // Handle Email Input
  const handleEmail = text => {
    setEmail(text);
    if (!verifyEmail) setVerifyEmail(true);
  };
  // Remember me functionality if user click on remember me

  // Get mac address
  const getMac = async () => {
    try {
      const response = await DeviceInfo.getUniqueId();
      if (response) {
        setUserMac(response);
      } else {
        setUserMac('Not Detected');
      }
    } catch (error) {
      console.log('Mac Error is ', error);
    }
  };

  // Sohail change start

  // const handleGu=()=>
  // {

  // }

  // End of mac address getting

  useFocusEffect(
    React.useCallback(() => {
      // Mac address get function
      getMac();

      // Retrieve Buyer email , password and remember me from local storage
      const retrieveUserData = async () => {
        const buyer_password = await AsyncStorage.getItem('buyer_password');
        const buyer_email = await AsyncStorage.getItem('buyer_email');
        const remember = await AsyncStorage.getItem('remember');
        if (buyer_password && buyer_email && remember) {
          setPassword(buyer_password);
          setEmail(buyer_email);
          setIsChecked(true);
        } else {
          setIsChecked(false);
          setPassword('');
          setEmail('');
        }
      };

      retrieveUserData();
      // End of Retrieve Buyer email , password and remember me from local storage

      //  Get Firebase Token
      const checkToken = async () => {
        const token = await messaging().getToken();
        if (token) {
          setToken(token);
        }
      };

      checkToken();
      //  End of Firebase Token function
    }, []),
  );

  // Sign In handling
  const handleSignIn = async () => {
    const trimmedEmail = email.trim();
    const trimmedPassword = password.trim();
    // Perform validation
    if (trimmedEmail === '' || trimmedPassword === '') {
      ToastAndroid.show(
        'Please enter both email and password',
        ToastAndroid.SHORT,
      );
      return;
    }

    try {
      setShowModal(true);
      const {data} = await userLogin({
        email,
        password,
        setShowModal,
      });

      if (data.length > 0) {
        if (data[0].isBlocked == true) {
          ToastAndroid.show(
            'Your Bussiness has been Blocked by Administrator',
            ToastAndroid.SHORT,
          );
          return;
        } else if (data[0].inActive == true) {
          if (data[0].remarks.length > 0) {
            ToastAndroid.show(
              'InActive Account!',
              data[0].remarks,
              ToastAndroid.SHORT,
            );
            return;
          }
        } else {
          const buyerID = data[0].buyerID;
          const userID = data[0].userID;
          const buyerName = data[0].buyerName;
          const bussinessID = data[0].bussinessID;
          const bussinessName = data[0].bussinessName;
          const buyerEmail = data[0].buyerEmail;
          const buyerPhone = data[0].buyerPhone;
          const jwtToken = data[0].jwtToken;
          const inActive = data[0].inActive;

          // Save to AsyncStorage
          await AsyncStorage.setItem('buyerID', buyerID.toString());
          await AsyncStorage.setItem('userID', userID.toString());
          await AsyncStorage.setItem('usermac', usermac.toString());
          await AsyncStorage.setItem('buyerName', buyerName.toString());
          await AsyncStorage.setItem('bussinessID', bussinessID.toString());
          await AsyncStorage.setItem('bussinessName', bussinessName.toString());
          await AsyncStorage.setItem('buyerEmail', buyerEmail.toString());
          await AsyncStorage.setItem('buyerPhone', buyerPhone.toString());
          await AsyncStorage.setItem('JWTToken', jwtToken);
          await AsyncStorage.setItem('isApproved', data[0].isApproved.toString());

          // ========== CHECK 1: Email not verified ==========
          if (data[0].isEmailVerified == false) {
            ToastAndroid.show(
              'Email not verified, Please verify your Email first',
              ToastAndroid.SHORT,
            );
            navigation.navigate('verification');
            return;
          }

          // ========== CHECK 2: Account approved ==========
          if (data[0].isApproved == true) {
            await AsyncStorage.setItem('documentStatus', 'verified');

            // Remember me
            if (isChecked) {
              await AsyncStorage.setItem('buyer_email', email);
              await AsyncStorage.setItem('buyer_password', password);
              await AsyncStorage.setItem('remember', isChecked.toString());
            } else {
              await AsyncStorage.multiRemove(['buyer_email', 'buyer_password']);
            }

            // Log device
            const userDeviceType = Platform.OS === 'android' ? 'Android' : Platform.OS === 'ios' ? 'IOS' : 'Other';
            await addUserLog({buyerID, userDeviceType, usermac, token, inActive, jwtToken});

            navigation.navigate('dashboard');
            return;
          }

          // ========== CHECK 3: Not approved - Check if documents uploaded ==========
          const docsResult = await getBusinessDocuments({
            businessID: bussinessID,
            JWTToken: jwtToken,
          });

          console.log('=== DOCUMENTS CHECK ===');
          console.log('Documents count:', docsResult.data?.length || 0);

          if (docsResult.statusCode === 200 && docsResult.data && docsResult.data.length > 0) {
            // ✅ Documents uploaded - Go to Dashboard (Pending status)
            ToastAndroid.show('Your documents are pending for review', ToastAndroid.SHORT);
            await AsyncStorage.setItem('documentStatus', 'pending');

            // Remember me
            if (isChecked) {
              await AsyncStorage.setItem('buyer_email', email);
              await AsyncStorage.setItem('buyer_password', password);
              await AsyncStorage.setItem('remember', isChecked.toString());
            }

            // Log device
            const userDeviceType = Platform.OS === 'android' ? 'Android' : Platform.OS === 'ios' ? 'IOS' : 'Other';
            await addUserLog({buyerID, userDeviceType, usermac, token, inActive, jwtToken});

            navigation.navigate('dashboard');  // ✅ Go to Dashboard
          } else {
            // ❌ No documents - Go to Upload screen
            ToastAndroid.show('Please upload your business documents for verification', ToastAndroid.SHORT);
            await AsyncStorage.setItem('documentStatus', 'none');

            navigation.navigate('upload');  // ✅ Go to Upload
          }
        }
      } else {
        ToastAndroid.show(
          'Please Enter correct Login Credentials',
          ToastAndroid.SHORT,
        );
      }
    } catch (error) {
      ToastAndroid.show(
        'Failed to connect to the server. Please try again later.',
        ToastAndroid.SHORT,
      );
      console.error('Login API error', error);
    } finally {
      setShowModal(false);
    }
  };

  // ================== Forgot Password ==========================
  const [forgotEmail, setForgotEmail] = useState('');
  const handleForgotEmail = text => {
    setForgotEmail(text);
  };

  const forgotFunction = async () => {
    if (forgotEmail === '') {
      ToastAndroid.show('Email is required', ToastAndroid.SHORT);
      return;
    } else {
      const {data} = await forgotPasswordAPI({forgotEmail});

      if (data.length > 0) {
        const inActive = data[0].inActive;
        const isBlocked = data[0].isBlocked;

        if (inActive == false && isBlocked == false) {
          ToastAndroid.show(
            'We have sent your Credential details, kindly check your email.',
            ToastAndroid.SHORT,
          );
          // navigation.navigate('login');
        } else {
          ToastAndroid.show(
            'Your Account is Blocked, Kindly contact Administrator.',
            ToastAndroid.SHORT,
          );
        }
      } else {
        ToastAndroid.show(
          'Your given email is not found, please try to connect with registered email.',
          ToastAndroid.SHORT,
        );
      }
    }
    setForgotPasswordModal(false);
    setForgotEmail('');
  };

  // ================== End of Forgot Password ==========================

  return (
    <>
      <LinearGradient colors={['#fff', '#EDF4FF']} style={{flex: 1}}>
        <ScrollView>
          <LoginHeader />

          <View style={styles.registerWrapper}>
            <View style={styles.formWrapper}>
              <View style={[styles.formContainer, {marginTop: 50}]}>
                <Text
                  style={[
                    styles.textCenter,
                    styles.signupTitle,
                    {fontSize: normalizeFontSize(16)},
                  ]}>
                  Sign In
                </Text>
                <Text
                  style={[
                    styles.textCenter,
                    styles.signupText,
                    {fontSize: normalizeFontSize(10)},
                  ]}>
                  Enter Your E-mail and Password
                </Text>

                <CustomInput
                  placeholder="Email"
                  // icon={require('../assets/images/icons_images/email.png')}
                  icon={<EmailIcon />}
                  value={email}
                  onChangeText={handleEmail}
                  // isValid={verifyEmail && email.length < 2 ? true : false}
                  isValid={false}
                  keyboardType="email-address"
                />

                <CustomInput
                  placeholder="Password"
                  icon={<PasswordIcon />}
                  value={password}
                  onChangeText={text => setPassword(text)}
                  // isValid={verifyPassword == true ? true : false}
                  isValid={false}
                  keyboardType="default"
                  secureTextEntry={true}
                />

                <View style={styles.appBtnContainer}>
                  <TouchableOpacity onPress={toggleCheckbox}>
                    <View style={[styles.textBlack, styles.rememberMe]}>
                      <View>
                        <View style={styles.checkbox}>
                          {isChecked && (
                            <Icon
                              name="check"
                              size={normalizeFontSize(15)}
                              color="green"
                            />
                          )}
                        </View>
                      </View>

                      <View>
                        <Text
                          style={[
                            styles.textBlack,
                            {fontSize: normalizeFontSize(11)},
                          ]}>
                          {' '}
                          Remember me
                        </Text>
                      </View>
                    </View>
                  </TouchableOpacity>
                </View>

                <View style={styles.appBtnContainer}>
                  <TouchableOpacity
                    style={styles.appBtn}
                    onPress={() => handleSignIn()}>
                    <Text style={styles.appBtnText}>Sign In</Text>
                  </TouchableOpacity>
                </View>

                <Modal
                  visible={showModal}
                  transparent={true}
                  animationType="fade"
                  onRequestClose={() => setShowModal(false)}>
                  <View
                    style={{
                      flex: 1,
                      justifyContent: 'center',
                      alignItems: 'center',
                      backgroundColor: 'rgba(0, 0, 0, 0.5)',
                    }}>
                    <View
                      style={{
                        backgroundColor: '#fff',
                        padding: 20,
                        borderRadius: 10,
                        alignItems: 'center',
                      }}>
                      <ActivityIndicator size="large" color="green" />
                    </View>
                  </View>
                </Modal>

                {/* end of modal */}

                <View style={styles.signUpDetails}>
                  <View style={styles.alreadyLogin}>
                    <Text style={styles.signUpDetailsText}>
                      Don't have an account?{' '}
                    </Text>

                    <TouchableOpacity
                      onPress={() => navigation.navigate('register')}>
                      <Text
                        style={{
                          fontSize: normalizeFontSize(11),
                          color: '#A41D22',
                          fontWeight: '500',
                        }}>
                        Sign Up
                      </Text>

                 
                    </TouchableOpacity>
                  </View>

                  <View style={styles.alreadyLogin}>
                    <Text style={styles.signUpDetailsText}></Text>

                    <TouchableOpacity
                      onPress={() => setForgotPasswordModal(true)}>
                      <Text
                        style={{
                          fontSize: normalizeFontSize(11),
                          color: primaryColor,
                          fontWeight: '500',
                          padding: 3,
                        
                          borderBottomColor: primaryColor,
                          borderBottomWidth: 0.5,
                         
                          marginTop: 10,
                        }}>
                        Forgot Password
                      </Text>
                    </TouchableOpacity>
                  </View>
                </View>
              </View>
            </View>

         
          </View>
        </ScrollView>

        {/* Footer */}
        <View style={styles.footer}>
          <Text style={{fontSize: normalizeFontSize(10), color: 'black'}}>
            Copyright 2024
          </Text>

          <Text style={{fontSize: normalizeFontSize(10), color: 'black'}}>
            {' '}
            All rights reserved.
          </Text>
        </View>
      </LinearGradient>

      {/* Forgot Password Modal */}
      <Modal
        visible={forgotPasswordModal}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setForgotPasswordModal(false)}>
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <TouchableOpacity
              style={styles.closeButton}
              onPress={() => setForgotPasswordModal(false)}>
              <Text style={styles.closeButtonText}>×</Text>
            </TouchableOpacity>
            <Text style={styles.modalTitle}>Forgot Password</Text>
            <CustomInput
              placeholder="Enter your email"
              icon={<EmailIcon />}
              value={forgotEmail}
              onChangeText={handleForgotEmail}
              keyboardType="email-address"
            />
            <View style={styles.modalButtonContainer}>
              <TouchableOpacity
                style={styles.appBtn}
                onPress={() => {
                  forgotFunction();
                }}>
                <Text style={styles.appBtnText}>Submit</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </>
  );
};

export default Login;
