import {
  SafeAreaView,
  View,
  Text,
  Image,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Dimensions,
  ToastAndroid,
} from 'react-native';
import React, {useState} from 'react';
import styles from './changePassword.js';
import {useNavigation} from '@react-navigation/native';
import BackArrow from '../../../assets/svg/BackArrow.jsx';
import {primaryColor} from '../../../utils/color.js';
import ArrowBack from 'react-native-vector-icons/Ionicons.js';
import CustomInput from '../../../components/common/CustomInput.jsx';
// Local Storage
import AsyncStorage from '@react-native-async-storage/async-storage';
// Icons
import PasswordIcon from '../../../assets/svg/PasswordIcon.jsx';
import {ChangePasswordAPI, updateUserLog} from '../../../api/UserProfile.jsx';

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
const ChangePassword = () => {
  const navigation = useNavigation();
   // Go back Handle

  // const handleGoBack = () => {
  //   navigation.goBack();
  // };

  const debounce = (func, delay) => {
    let timeoutId;
    return (...args) => {
      clearTimeout(timeoutId);
      timeoutId = setTimeout(() => {
        func(...args);
      }, delay);
    };
  };

  const debouncedGoBack = debounce(() => {
    navigation.goBack();
   
  }, 1000); // 1000ms debounce delay

  const handleGoBack = () => {
    debouncedGoBack();
  };

  // End of go back handle




  const [oldPassword, setOldPassword] = useState('');
  const handlePassword = text => {
    setOldPassword(text);
  };










  const [newPassword, setNewPassword] = useState('');
  const [errorPassword, setErrorPassword] = useState(false);
  const handleNewPassword = text => {
    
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

    setNewPassword(text);
    setErrorPassword(errorMsg);
  };








  const [confirmPassword, setConfirmPassword] = useState('');
  const [errorConfirmPassword, setErrorConfirmPassword] = useState(false);
  const handleConfirmPassword = text => {
    setConfirmPassword(text);
    if (!errorConfirmPassword) setErrorConfirmPassword(true);
  };

  const passwordMatched = () => {
    return newPassword === confirmPassword;
  };


  // ============================= Change Password ======================
  const HandleChangePassword = async () => {
    // logout();
    // return;
    if (oldPassword === '' || newPassword === '' || confirmPassword === '') {
      ToastAndroid.show('Please fill all the fields', ToastAndroid.SHORT);
    } else if (newPassword !== confirmPassword) {
      ToastAndroid.show(
        'New Password should be matched with Confirm password',
        ToastAndroid.SHORT,
      );
    } else {
      const buyerID = await AsyncStorage.getItem('buyerID');
      const JWTToken = await AsyncStorage.getItem('JWTToken');
      const {data} = await ChangePasswordAPI({
        buyerID,
        newPassword,
        oldPassword,
        JWTToken
      });

      if (data === 404) {
        ToastAndroid.show('Please Enter Correct Password', ToastAndroid.SHORT);
      }else{
        ToastAndroid.show('Your Password has been changed', ToastAndroid.SHORT);
        setOldPassword('');
        setNewPassword('');
        setConfirmPassword('');

        logout();
      }
    }
  };
  // ======================= End of Change Password =========================





  // ====================== Logout Dealer ==================================
  const logout = async () => {
    try {
      // Get all values from AsyncStorage
      const buyerID = await AsyncStorage.getItem('buyerID');
      const usermac = await AsyncStorage.getItem('usermac');
      const userID = await AsyncStorage.getItem('userID');
      const buyerEmail = await AsyncStorage.getItem('buyerEmail');
      const buyerPassword = await AsyncStorage.getItem('buyer_password');
  
      // Log all the retrieved values to check if they exist
      console.log('BuyerID:', buyerID);
      console.log('Usermac:', usermac);
      console.log('UserID:', userID);
      console.log('BuyerEmail:', buyerEmail);
      console.log('BuyerPassword:', buyerPassword);

      // return;
  
    
  
      // Remove items if they exist
      if (buyerID) await AsyncStorage.removeItem('buyerID');
      if (usermac) await AsyncStorage.removeItem('usermac');
      if (userID) await AsyncStorage.removeItem('userID');
      if (buyerEmail) await AsyncStorage.removeItem('buyerEmail');
      if (buyerPassword) await AsyncStorage.removeItem('buyer_password');

   
  
      // Reset navigation after clearing AsyncStorage
      navigation.reset({
        index: 0,
        routes: [{ name: 'signin' }],
      });
  
      // navigation.navigate('signin');
    } catch (error) {
      console.error('Error clearing AsyncStorage:', error);
    }
  };
  
  
  // ========================= End of Buyer Logout Function ==============================

  return (
    <SafeAreaView>
      <ScrollView>
        {/* <AppHeader /> */}
        <View style={styles.searchArea}>
        <TouchableOpacity onPress={handleGoBack} style={styles.backContainer}>
            <View style={styles.backWrapper}>
           
              <ArrowBack name="arrow-back" size={normalizeFontSize(25)} color={primaryColor} />
            </View>
          </TouchableOpacity>
          <View style={styles.carDetailsArea}>
            <Text style={styles.liveCarText}>Change Password</Text>
          </View>
          <View style={{marginRight: 11}}></View>
        </View>

        <View style={styles.notificationTop}>
          <Text
            style={{
              fontSize: normalizeFontSize(12),
              color: 'black',
              fontWeight: '700',
              marginBottom: 10,
            }}>
            Update Your Password
          </Text>
        </View>

        <View style={styles.faqForm}>
     

          <View style={{padding: normalizeFontSize(6)}}>
            <CustomInput
              placeholder="Enter Old Password"
              icon={<PasswordIcon />}
              value={oldPassword}
              onChangeText={handlePassword}
              isValid={false}
              faqborder={true}
              keyboardType="default"
              secureTextEntry={true}
            />

            <CustomInput
              placeholder="Enter New Password"
              icon={<PasswordIcon />}
              value={newPassword}
              onChangeText={handleNewPassword}
              isValid={false}
              faqborder={true}
              keyboardType="default"
              secureTextEntry={true}
            />
              {errorPassword ? (
                  <Text style={styles.errorMsg}>{errorPassword}</Text>
                ) : null}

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
              faqborder={true}
              keyboardType="default"
              secureTextEntry={true}
            />
             {!passwordMatched() && confirmPassword.length > 0 && (
                  <Text style={styles.errorMsg}>
                    Password should be matched
                  </Text>
                )}


            <View style={styles1.appBtnContainer}>
              <TouchableOpacity
                style={styles1.appBtn}
                onPress={() => HandleChangePassword()}>
                <Text style={styles1.appBtnText}>Change Password</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

// Add navigationOptions to hide bottom tab navigator
ChangePassword.options = {
  tabBarVisible: false,
};

const styles1 = StyleSheet.create({
  container: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderColor: '#575757',
    borderWidth: 0.3,
    borderRadius: 5,
  },
  input: {
    marginLeft: 15,
    color: 'black',
    fontSize: 10,
    display: 'flex',
    textAlignVertical: 'top',
  },
  icon: {
    color: '#575757',
    fontSize: 15,
    width: 22,
  },
  appBtn: {
    backgroundColor: primaryColor,
    width: normalizeChartSize(132),
    padding: normalizeFontSize(8),
    borderRadius: 5,
  },
  appBtnText: {
    textAlign: 'center',
    color: '#fff',
    fontSize: normalizeFontSize(12),
    fontWeight: '700',
  },
  appBtnContainer: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'flex-start',
    marginTop: 10,
    marginBottom: 0
  },
});
export default ChangePassword;
