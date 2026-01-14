import {
  SafeAreaView,
  View,
  Text,
  TextInput,
  Image,
  TouchableOpacity,
  Dimensions,
  ToastAndroid,
  
} from 'react-native';

import React, {useEffect, useState} from 'react';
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
// Icons

import Pencil from '../../../assets/svg/PencilEdit.jsx';
import styles from './profile.js';
import {useNavigation} from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import BackArrow from '../../../assets/svg/BackArrow.jsx';
import {launchImageLibrary} from 'react-native-image-picker';
import {ScrollView} from 'react-native-gesture-handler';
import {
  GetDealerProfile,
  updateDealerProfileAPI,
} from '../../../api/UserProfile.jsx';
import ArrowBack from 'react-native-vector-icons/Ionicons.js';
import {primaryColor} from '../../../utils/color.js';
const screenHeight = Dimensions.get('window').height;
const Profile = () => {
  const navigation = useNavigation();
  const isEditable = false;

  // ============================ Go back Handle ============================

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

  // ============================ End of go back handle ============================



 

  // ======================== User Profile Edit ======================

  const [fullName, setFullName] = useState('');
  const handleFullName = text => {
    setFullName(text);
  };

  const [designation, setDesignation] = useState('');
  const handleDesignation = text => {
    setDesignation(text);
  };

  const [email, setEmail] = useState('');

  const [phone, setPhone] = useState('');
  const handlePhone = text => {
    setPhone(text);
  };

  const UpdateProfile = async () => {
    const buyerID = await AsyncStorage.getItem('buyerID');
    const JWTToken = await AsyncStorage.getItem('JWTToken');

    if (fullName === '' || phone === '' || designation === '') {
      ToastAndroid.show('Please fill all the fields', ToastAndroid.SHORT);
    } else {
      const {statusCode, data} = await updateDealerProfileAPI({
        buyerID,
        fullName,
        designation,
        phone,
        JWTToken
      });

      if (data == 201) {
        ToastAndroid.show('Details updated ', ToastAndroid.SHORT);
        getDealerProfileFun();
      }
    }
  };

 // ========================End of User Profile Edit ======================





  // ============================ Get Dealer Profile =======================
  
  const getDealerProfileFun = async () => {
    const buyerID = await AsyncStorage.getItem('buyerID');
    const JWTToken = await AsyncStorage.getItem('JWTToken');
    const {statusCode, data} = await GetDealerProfile({buyerID,JWTToken});

    if (statusCode == 200) {
     
      setFullName(data[0].buyerName);
      setDesignation(data[0].designation);
      setEmail(data[0].buyerEmail);
      setPhone(data[0].buyerPhone)

    } else {
      console.log('Cannot get dealer profile ', statusCode );
    }
  };
  

  // ============================ End of Get Dealer Profile ===================


useEffect(()=>{
  getDealerProfileFun();
},[])
  
 

  // Profile Image

  const [profileImage, setProfileImage] = useState(null);

  const pickImage = () => {
    launchImageLibrary({mediaType: 'photo'}, response => {
      if (response.didCancel) {
        console.log('User cancelled image picker');
      } else if (response.error) {
        console.log('ImagePicker Error: ', response.error);
      } else {
        const source = {uri: response.assets[0].uri};
        setProfileImage(source);
      }
    });
  };


  // End of profile image

  return (
    <SafeAreaView>
      {/* <AppHeader /> */}
      <ScrollView>
        <View style={styles.searchArea}>
        <TouchableOpacity onPress={handleGoBack} style={styles.backContainer}>
            <View style={styles.backWrapper}>
              {/* <BackArrow /> */}
              {/* <Text style={[styles.backArrow]}>Back</Text> */}
              <ArrowBack name="arrow-back" size={normalizeFontSize(22)} color={primaryColor} />
            </View>
          </TouchableOpacity>
          <View>
            <Text style={styles.liveCarText}>User Profile</Text>
          </View>
          <View>
            <Text></Text>
          </View>
        </View>

        {/* Profile Image */}

       

        {/* End of Profile Image */}

        <View style={styles.cardContainer}>
          <View style={{marginBottom: 8}}>
            <Text
              style={{
                marginLeft: '3%',
                padding: 3,
                color: '#575757',
                fontSize: normalizeFontSize(11),
              }}>
              Full Name
            </Text>
            <View style={[styles.inputContainer]}>
              <TextInput
                style={styles.input}
                placeholder="Enter Full Name"
                placeholderTextColor="#575757"
                keyboardType="default"
                value={fullName}
                onChangeText={handleFullName}
              />
              <View style={styles.icon}>
                <Pencil />
              </View>
            </View>
          </View>

          <View style={{marginBottom: 8}}>
            <Text
              style={{
                marginLeft: '3%',
                padding: 3,
                color: '#575757',
                fontSize: normalizeFontSize(11),
              }}>
              Designation
            </Text>
            <View style={[styles.inputContainer]}>
              <TextInput
                style={styles.input}
                placeholder="Enter Your Designation"
                placeholderTextColor="#575757"
                keyboardType="default"
                value={designation}
                onChangeText={handleDesignation}
              />
              <View style={styles.icon}>
                <Pencil />
              </View>
            </View>
          </View>

          <View style={{marginBottom: 8}}>
            <Text
              style={{
                marginLeft: '3%',
                padding: 3,
                color: '#575757',
                fontSize: normalizeFontSize(11),
              }}>
              Cannot Change Email Address
            </Text>
            <View
              style={[
                styles.inputContainer,
                !isEditable && styles.disabledInput,
              ]}>
              <TextInput
                style={[styles.input]}
                placeholder="Your Email"
                placeholderTextColor="#575757"
                keyboardType="email-address"
                value={email}
                editable={isEditable}
              />
              <View style={styles.icon}>
                <Pencil />
              </View>
            </View>
          </View>

          <View style={{marginBottom: 8}}>
            <Text
              style={{
                marginLeft: '3%',
                padding: 3,
                color: '#575757',
                fontSize: normalizeFontSize(11),
              }}>
              Phone
            </Text>
            <View style={[styles.inputContainer]}>
              <TextInput
                style={styles.input}
                placeholder="Enter Your Phone"
                placeholderTextColor="#575757"
                keyboardType="numeric"
                value={phone}
                onChangeText={handlePhone}
              />
              <View style={styles.icon}>
                <Pencil />
              </View>
            </View>
          </View>


          <View style={{marginBottom: normalizeFontSize(8)}}>
            <View style={[styles.Buttons]}>
              <TouchableOpacity style={styles.savebtn} onPress={UpdateProfile}>
                <Text style={{color: '#fff', textAlign: 'center',fontSize:normalizeFontSize(12),padding:normalizeFontSize(4)}}>
                  Save Changes
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default Profile;
