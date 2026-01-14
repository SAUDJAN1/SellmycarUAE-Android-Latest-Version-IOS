import {
  View,
  Text,
  TextInput,
  ScrollView,
  TouchableOpacity,
  ToastAndroid,
  Image,
  Modal,
} from 'react-native';
import React, {useState} from 'react';
import styles from '../styles/registerLogin.js';
import CustomInput from '../components/common/CustomInput.jsx';
import CircleIcon from 'react-native-vector-icons/Octicons.js';
import {useNavigation} from '@react-navigation/native';
import LinearGradient from 'react-native-linear-gradient';
import LoadingIndicator from '../components/common/LoadingIndicator.jsx';
import RegisterHeader from '../components/common/RegisterHeader.jsx';
import DownIcon from 'react-native-vector-icons/AntDesign.js';
// Local Storage
import AsyncStorage from '@react-native-async-storage/async-storage';
import {bussinessRegistration} from '../api/UserProfile.jsx';

// Icons
import NameIcon from '../assets/svg/NameIcon.jsx';
import BusinessIcon from '../assets/svg/BusinessIcon.jsx';
import AddressIcon from '../assets/svg/AddressIcon.jsx';
import JobTitleIcon from '../assets/svg/JobTitleIcon.jsx';
import EmailIcon from '../assets/svg/EmailIcon.jsx';
import PasswordIcon from '../assets/svg/PasswordIcon.jsx';
import {Dimensions} from 'react-native';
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
const Register = () => {
  const navigation = useNavigation();

  // Sign Up Input Field data getting here
  const [name, setName] = useState('');
  const [errorName, setErrorName] = useState(false);

  const [businessName, setBusinessName] = useState('');
  const [errorBusinessName, setErrorBusinessName] = useState(false);

  const [businessAddress, setBusinessAddress] = useState('');
  const [errorBusinessAddress, setErrorBusinessAddress] = useState(false);

  const [email, setEmail] = useState('');
  const [errorEmail, setErrorEmail] = useState(false);

  const [phone, setPhone] = useState('');
  const [errorPhone, setErrorPhone] = useState(false);

  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const [errorPassword, setErrorPassword] = useState(false);
  const [errorConfirmPassword, setErrorConfirmPassword] = useState(false);

  const [loading, setLoading] = useState(false);

  // Handle All Input and Validate checking
  const handleName = text => {
    setName(text);
    if (!errorName) setErrorName(true);
  };

  const handleBusinessName = text => {
    setBusinessName(text);
    if (!errorBusinessName) setErrorBusinessName(true);
  };

  const handleBusinessAddress = text => {
    setBusinessAddress(text);
    if (!errorBusinessAddress) setErrorBusinessAddress(true);
  };

  const handleEmail = text => {
    setEmail(text);
    if (!errorEmail) setErrorEmail(true);
  };

  const handlePhone = text => {
    setPhone(text);
    if (!errorPhone) setErrorPhone(true);
    
  };

  const handlePassword = text => {
    const specialCharacterRegex = /[@<>$%?&]/; // Adjust this regex to include all required special characters

    const isValidLength = text.length >= 8;
    const hasNumber = /\d/.test(text);
    const hasLowercase = /[a-z]/.test(text);
    const hasUppercase = /[A-Z]/.test(text);
    const hasSpecialCharacter = specialCharacterRegex.test(text);

    let errorMsg = '';
    if (!isValidLength)
      errorMsg += 'Password must be at least 8 characters long.\n';
    if (!hasNumber) errorMsg += 'Password must contain at least one number.\n';
    if (!hasLowercase)
      errorMsg += 'Password must contain at least one lowercase letter.\n';
    if (!hasUppercase)
      errorMsg += 'Password must contain at least one uppercase letter.\n';
    if (!hasSpecialCharacter)
      errorMsg += 'Password must contain at least one special character.\n';

    setPassword(text);
    setErrorPassword(errorMsg);
  }; 
  const handleConfirmPassword = text => {
    setConfirmPassword(text);
    if (!errorConfirmPassword) setErrorConfirmPassword(true);
  };

  const passwordMatched = () => {
    return password === confirmPassword;
  };

  // Designation Section
  const [modalVisible, setModalVisible] = useState(false);
  const [designation, setDesignation] = useState('');
  const [designationError, setDesignationError] = useState(false);
  const options = [
    'Owner',
    'General Manager',
    'Sales Manager',
    'Showroom Supervisor',
    'Sales Associate',
    'Sales Executive',
    'Senior Sales Executive',
    'Customer Service Representative',
    'Client Relations Mananger',
    'Showroom Manager',
    'Assistant Manager',
  ];

  const handleSelectOption = option => {
    setDesignation(option);
    setModalVisible(false);
    setDesignationError(false);
    // You can perform any other actions here, such as updating state or calling an API
  };

  // End of Designation

  const signUpHandle = async () => {
    // Check if any input field is empty
    if (name === '' || businessName === '' || businessAddress === '') {
      ToastAndroid.show(
        'Please fill in all required fields',
        ToastAndroid.SHORT,
      );
      return; // Prevent form submission
    }

    if (name.length < 2) {
      return;
    }

    if (!passwordMatched()) {
      ToastAndroid.show(
        'Password confirmation does not match',
        ToastAndroid.SHORT,
      );
      return; // Prevent form submission
    }

    if (!designation) {
      setDesignationError(true);
      return;
    }

    setLoading(true);

    // API Call

    const {data} = await bussinessRegistration(
      businessName,
      name,
      phone,
      email,
      designation,
      password,
      businessAddress,
    );
   
    if (data.bussinessID == -207) {
      ToastAndroid.show(
        'Bussiness Name Already registered,Choose different name',
        ToastAndroid.SHORT,
      );
      setLoading(false);
      return;
    } else if (data.bussinessID == -208) {
      ToastAndroid.show(
        'Email already registered, Choose different Email',
        ToastAndroid.SHORT,
      );
      setLoading(false);
      return;
    } else if (data.bussinessID == -209) {
      ToastAndroid.show(
        'Phone Number Already Exist, Choose different One',
        ToastAndroid.SHORT,
      );
      setLoading(false);
      return;
    } else {
      await AsyncStorage.setItem('bussinessID', data.bussinessID.toString() || '');
      await AsyncStorage.setItem('bussinessName', data.bussinessName.toString()  || '');
      await AsyncStorage.setItem('userID', data.buyerID.toString()  || '');
      await AsyncStorage.setItem('fullName', data.buyerName.toString()  || '');
      await AsyncStorage.setItem('designation', data.designation.toString()  || '');
      await AsyncStorage.setItem('userRoleID', data.roleID.toString()  || '');
      await AsyncStorage.setItem('usermac', data.usermac || '');
      await AsyncStorage.setItem(
        'isEmailVerified',
        data.isEmailVerified || 'false',
      );
      await AsyncStorage.setItem('isApproved', 'false');
      await AsyncStorage.setItem('JWTToken', data.jwtToken || '');
      setLoading(false);
      ToastAndroid.show(
        'Registration has been successfully, Please verify your Email',
        ToastAndroid.SHORT,
      );
      navigation.navigate('verification');
    }
  };

  return (
    <>
      <LinearGradient colors={['#fff', '#EDF4FF']} style={{flex: 1}}>
        <ScrollView>
          {/* <View style={styles.registerContainer}> */}

          <RegisterHeader />
          <View style={styles.registerWrapper}>
            {/* <ImageBackground
              source={require('../assets/images/car_bg.png')}
              style={styles.bgImage}
              resizeMode="contain"> */}
            <View style={styles.formWrapper}>
              <View style={styles.formContainer}>
                <Text style={[styles.textCenter, styles.signupTitle]}>
                  Sign Up
                </Text>
                <Text style={[styles.textCenter, styles.signupText]}>
                  Create Your Account
                </Text>

                {/* Name Input */}
                <CustomInput
                  placeholder="Name"
                  icon={<NameIcon />}
                  value={name}
                  onChangeText={handleName}
                  isValid={errorName && name.length < 2 ? true : false}
                />
                {errorName && name.length < 2 ? (
                  <Text style={styles.errorMsg}>Name is required</Text>
                ) : null}

                {/* Business Name Input */}
                <CustomInput
                  placeholder="Business Name"
                  icon={<BusinessIcon />}
                  value={businessName}
                  onChangeText={handleBusinessName}
                  isValid={
                    errorBusinessName && businessName.length < 2 ? true : false
                  }
                />
                {errorBusinessName && businessName.length < 2 ? (
                  <Text style={styles.errorMsg}>Business Name is required</Text>
                ) : null}

                {/* Business Address Input */}
                <CustomInput
                  placeholder="Business Address"
                  icon={<AddressIcon />}
                  value={businessAddress}
                  onChangeText={handleBusinessAddress}
                  isValid={
                    errorBusinessAddress && businessAddress.length < 2
                      ? true
                      : false
                  }
                />
                {errorBusinessAddress && businessAddress.length < 2 ? (
                  <Text style={styles.errorMsg}>
                    Business Address is required
                  </Text>
                ) : null}

                {/* Designation Section */}
                <View>
                  <TouchableOpacity
                    onPress={() => setModalVisible(true)}
                    style={styles.inputContainer}>
                    <Text style={styles.icon}>
                      
                      <JobTitleIcon />
                    </Text>
                    <TextInput
                      placeholder="Select Designation"
                      value={designation}
                      placeholderTextColor="#575757"
                      editable={false}
                      style={[styles.input, {fontFamily: 'Poppins-Medium'}]}
                    />
                    <Text style={styles.icon}>
                      <DownIcon name="down" />
                    </Text>
                  </TouchableOpacity>
                  <Modal
                    animationType="fade"
                    transparent={true}
                    visible={modalVisible}
                    onRequestClose={() => setModalVisible(false)}>
                    <TouchableOpacity
                      style={styles.modalOverlay}
                      activeOpacity={1}
                      onPress={() => setModalVisible(false)}>
                      <View style={styles.modalContent}>
                        {options.map((option, index) => (
                          <TouchableOpacity
                            key={index}
                            style={styles.option}
                            onPress={() => handleSelectOption(option)}>
                            <Text
                              style={{
                                color: 'black',
                                fontSize: normalizeFontSize(10),
                              }}>
                              {option}
                            </Text>
                          </TouchableOpacity>
                        ))}
                      </View>
                    </TouchableOpacity>
                  </Modal>
                </View>

                {/* End of Designation */}

                {designationError ? (
                  <Text style={styles.errorMsg}>Designation is required</Text>
                ) : null}

                {/* Email Input */}
                <CustomInput
                  placeholder="Email"
                  icon={<EmailIcon />}
                  value={email}
                  onChangeText={handleEmail}
                  isValid={errorEmail && email.length < 2 ? true : false}
                  keyboardType="email-address"
                />
                {errorEmail &&
                !email
                  .toLowerCase()
                  .match(
                    /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|.(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/,
                  ) ? (
                  <Text style={styles.errorMsg}>Valid Email Required</Text>
                ) : null}

                {/* Phone Number Input */}
                <CustomInput
                  placeholder="Phone"
                  phoneCode={971}
                  value={phone}
                  onChangeText={handlePhone}
                  isValid={errorPhone && phone.length !== 9 ? true : false}
                  keyboardType="phone-pad"
                />
                {errorPhone && phone.length < 9 ? (
                  <Text style={styles.errorMsg}>Valid Phone is required</Text>
                ) : null}

                {/* Password Input */}
                <CustomInput
                  placeholder="Password"
                  icon={<PasswordIcon />}
                  value={password}
                  onChangeText={handlePassword}
                  isValid={!!errorPassword}
                  keyboardType="default"
                  secureTextEntry={true}
                />
                {errorPassword ? (
                  <Text style={styles.errorMsg}>{errorPassword}</Text>
                ) : null}

                {/* Confirm Password Input */}
                <CustomInput
                  placeholder="Confirm Password"
                  icon={<PasswordIcon />}
                  value={confirmPassword}
                  onChangeText={handleConfirmPassword}
                  isValid={
                    errorConfirmPassword && confirmPassword.length < 8
                      ? true
                      : false
                  }
                  keyboardType="default"
                  secureTextEntry={true}
                />
                {!passwordMatched() && confirmPassword.length > 0 && (
                  <Text style={styles.errorMsg}>
                    Password should be matched
                  </Text>
                )}

                <View style={styles.appBtnContainer}>
                  <TouchableOpacity
                    style={styles.appBtn}
                    onPress={() => {
                      signUpHandle();
                    }}>
                    <Text style={styles.appBtnText}>Sign Up</Text>
                  </TouchableOpacity>
                </View>

                <View style={styles.signUpDetails}>
                  <View style={styles.alreadyLogin}>
                    <Text
                      style={[
                        styles.signUpDetailsText,
                        {fontFamily: 'Poppins-Regular'},
                      ]}>
                      Already have an account?{' '}
                    </Text>

                    <TouchableOpacity
                      onPress={() => navigation.navigate('signin')}>
                      <Text
                        style={{
                          fontSize: normalizeFontSize(11),
                          color: '#A41D22',
                          fontWeight: '500',
                          fontFamily: 'Poppins-Regular',
                        }}>
                        Login
                      </Text>
                    </TouchableOpacity>
                  </View>

                  <Text
                    style={[
                      styles.signUpDetailsText,
                      {fontFamily: 'Poppins-Regular'},
                    ]}>
                    By creating an account you accept{' '}
                  </Text>

                  <View style={styles.alreadyLogin}>
                    <Text
                      style={[
                        styles.signUpDetailsText,
                        {fontFamily: 'Poppins-Regular'},
                      ]}>
                      Our
                    </Text>

                    <TouchableOpacity
                      onPress={() => navigation.navigate('termsconditions')}>
                      <Text
                        style={{
                          fontSize: normalizeFontSize(11),
                          color: '#A41D22',
                          fontWeight: '500',
                          fontFamily: 'Poppins-Regular',
                        }}>
                        {' '}
                        Terms of Services{' '}
                      </Text>
                    </TouchableOpacity>
                    <Text
                      style={[
                        styles.signUpDetailsText,
                        {fontFamily: 'Poppins-Regular'},
                      ]}>
                      and
                    </Text>
                    <TouchableOpacity
                      onPress={() => navigation.navigate('privacypolicy')}>
                      <Text
                        style={{
                          fontSize: normalizeFontSize(11),
                          color: '#A41D22',
                          fontWeight: '500',
                          fontFamily: 'Poppins-Regular',
                        }}>
                        {' '}
                        Privacy Policy
                      </Text>
                    </TouchableOpacity>
                  </View>
                </View>
              </View>
            </View>
            {/* </ImageBackground> */}

            <View
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                flexDirection: 'row',
                padding: 20,
              }}>
              <View
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  marginLeft: 20,
                  marginRight: 20,
                }}>
             
              </View>

              <View
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  marginLeft: 20,
                  marginRight: 20,
                }}>
                <Text
                  style={{
                    fontSize: normalizeFontSize(10),
                    fontWeight: '500',
                    color: 'black',
                    fontFamily: 'Poppins-Regular',
                  }}>
              
                </Text>
                <Text
                  style={{
                    fontSize: normalizeFontSize(10),
                    fontWeight: '500',
                    color: 'black',
                    marginTop: 8,
                    fontFamily: 'Poppins-Regular',
                  }}>
               
                 
                </Text>
              </View>
            </View>
          </View>

          {/* </View> */}

          {/* Footer */}
          <View style={styles.footer}>
            <Text style={{fontSize: normalizeFontSize(10), color: 'black'}}>
             Copyright 2024
            </Text>
            <TouchableOpacity></TouchableOpacity>
            <Text style={{fontSize: normalizeFontSize(10), color: 'black'}}>
              {' '}
              All rights reserved.
            </Text>
          </View>

          {/* Loading indicator */}
          <LoadingIndicator visible={loading} />
        </ScrollView>
      </LinearGradient>
    </>
  );
};

export default Register;
