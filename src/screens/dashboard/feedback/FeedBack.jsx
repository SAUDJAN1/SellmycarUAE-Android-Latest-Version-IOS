import {
  SafeAreaView,
  View,
  Text,
  TextInput,
  Image,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Dimensions,
  ToastAndroid,
} from 'react-native';
import React, {useEffect, useState} from 'react';
import styles from './feedback.js';
import {useNavigation, useFocusEffect} from '@react-navigation/native';
import BackArrow from '../../../assets/svg/BackArrow.jsx';
import {primaryColor} from '../../../utils/color.js';
import AsyncStorage from '@react-native-async-storage/async-storage';
import CustomInput from '../../../components/common/CustomInput.jsx';
import ArrowBack from 'react-native-vector-icons/Ionicons.js';
import {saveBuyerFeedback} from '../../../api/UserProfile.jsx';
// Icons
import NameIcon from '../../../assets/svg/NameIcon.jsx';
import BusinessIcon from '../../../assets/svg/BusinessIcon.jsx';
import EmailIcon from '../../../assets/svg/EmailIcon.jsx';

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
const FeedBack = () => {
  const navigation = useNavigation();
  // Go back Handle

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
  const [name, setName] = useState('');
  const handleName = text => {
    setName(text);
  };

  const [email, setEmail] = useState('');
  const handleEmail = text => {
    setEmail(text);
  };

  const [phone, setPhone] = useState('');
  const handlePhone = text => {
    setPhone(text);
  };

  const [businessName, setBusinessName] = useState('');
  const handleBusinessName = text => {
    setBusinessName(text);
  };

  const [message, setMessage] = useState('');
  const handleMessage = text => {
    setMessage(text);
  };

  const handleFAQ = async () => {
    if (
      name === '' ||
      email === '' ||
      phone === '' ||
      businessName === '' ||
      message === ''
    ) {
      ToastAndroid.show('Please fill all the fields', ToastAndroid.SHORT);
    } else {
      let updatephone = '+971' + phone;

      const JWTToken = await AsyncStorage.getItem('JWTToken');
      const {result} = await saveBuyerFeedback(
        name,
        email,
        updatephone,
        businessName,
        message,
        JWTToken,
      );
      if (result == 201) {
        ToastAndroid.show(
          'Your Feedback is submitted successfully',
          ToastAndroid.SHORT,
        );
        setMessage('');
      } else {
        ToastAndroid.show(
          'We are unable to send your feedback rightnow, Please try again later',
          ToastAndroid.SHORT,
        );
      }
    }
  };

  const getAllBuyerData = async () => {
    const buyerName = await AsyncStorage.getItem('buyerName');
    const buyerEmail = await AsyncStorage.getItem('buyerEmail');
    const buyerPhone = await AsyncStorage.getItem('buyerPhone');
    const bussinessName = await AsyncStorage.getItem('bussinessName');
    setName(buyerName);
    setEmail(buyerEmail);
    setPhone(buyerPhone);
    setBusinessName(bussinessName);
  };

  useFocusEffect(
    React.useCallback(() => {
      getAllBuyerData();
    }, []),
  );

  return (
    <SafeAreaView>
      <ScrollView>
        {/* <AppHeader /> */}
        <View style={styles.searchArea}>
          <TouchableOpacity onPress={handleGoBack} style={styles.backContainer}>
            <View style={styles.backWrapper}>
              <ArrowBack
                name="arrow-back"
                size={normalizeFontSize(25)}
                color={primaryColor}
              />
            </View>
          </TouchableOpacity>
          <View style={styles.carDetailsArea}>
            <Text style={styles.liveCarText}>Feedback</Text>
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
            Your Feedback
          </Text>
        </View>

        <View style={styles.faqForm}>
          <Text style={styles.faqFormTitle}>
            Leave a feedback we’re looking forward to enhance experience based
            on your input
          </Text>

          <View style={{padding: 5}}>
            <CustomInput
              placeholder="Name"
              icon={<NameIcon />}
              value={name}
              onChangeText={handleName}
              isValid={false}
              faqborder={true}
            />

            <CustomInput
              placeholder="Email"
              icon={<EmailIcon />}
              value={email}
              onChangeText={handleEmail}
              isValid={false}
              faqborder={true}
              keyboardType="email-address"
            />
            <CustomInput
              placeholder="Phone"
              phoneCode={971}
              value={phone}
              onChangeText={handlePhone}
              isValid={false}
              faqborder={true}
              keyboardType="phone-pad"
            />

            <CustomInput
              placeholder="Bussiness Name"
              icon={<BusinessIcon />}
              value={businessName}
              onChangeText={handleBusinessName}
              isValid={false}
              faqborder={true}
            />

            <View style={styles1.container}>
              <View style={{width: '10%'}}>
                <Image
                  source={require('../../../assets/images/icons_images/message.png')} // Replace with the path to your microphone icon image
                  style={{
                    width: normalizeChartSize(13),
                    height: normalizeChartSize(13),
                    marginLeft: 10,
                    marginTop: 10,
                  }}
                />
              </View>
              <View style={{width: '90%'}}>
                <TextInput
                  style={styles1.input}
                  multiline
                  value={message}
                  onChangeText={handleMessage}
                  numberOfLines={4} // You can adjust the number of lines
                  placeholder="Message"
                  placeholderTextColor="#575757"
                />
              </View>
            </View>

            <View style={styles1.appBtnContainer}>
              <TouchableOpacity
                style={styles1.appBtn}
                onPress={() => handleFAQ()}>
                <Text style={styles1.appBtnText}>Send Message</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

// Add navigationOptions to hide bottom tab navigator
FeedBack.options = {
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
    fontSize: normalizeFontSize(10),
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
    width: normalizeChartSize(130),
    padding: normalizeFontSize(8),
    borderRadius: 5,
  },
  appBtnText: {
    textAlign: 'center',
    color: '#fff',
    fontSize: normalizeFontSize(10),
    fontWeight: '700',
  },
  appBtnContainer: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'flex-start',
    marginTop: 10,
    marginBottom: 10,
  },
});
export default FeedBack;
