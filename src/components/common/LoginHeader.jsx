import {
  View,
  Text,
  StyleSheet,
  Image,
  Button,
  TouchableOpacity,
  TextInput,
  Modal,
  Linking,
  Platform,
  Alert,
  Dimensions,
} from 'react-native';
import React, {useEffect, useState} from 'react';
import styles from './RegisterHeader.js';
import PhoneIcon from 'react-native-vector-icons/FontAwesome5.js';
import LoginIcon from 'react-native-vector-icons/FontAwesome.js';
import DropDownIcon from 'react-native-vector-icons/MaterialIcons.js';
import {useNavigation} from '@react-navigation/native';
import LogoIcon from '../../assets/svg/AppLogo.jsx';
const LoginHeader = () => {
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

  const navigation = useNavigation();

  const [showModal, setShowModal] = useState(false);

  const [selectedCountry, setSelectedCountry] = useState('Select Language');

  const countries = [
    {country: 'pakistan', code: '92'},
    {country: 'India', code: '98'},
    {country: 'Bangladesh', code: '93'},
  ];

  // ========== Phone Call Function ===================

  const makeCall = phoneNumber => {
    let phoneNumber1 = '';
    if (Platform.OS === 'android') {
      phoneNumber1 = `tel:${phoneNumber}`;
    } else {
      phoneNumber1 = `telprompt:${phoneNumber}`;
    }

    Linking.openURL(phoneNumber1);
  };

  // ================== End of Phone Call Function ==============

  return (
    <>
      <View style={styles.top}>
        <View style={styles.header}>
          <View style={styles.headerLeft}>
            <LogoIcon style={styles.logoImage} />
          </View>

          <View style={styles.headerRight}>
            <View>
              <TouchableOpacity
                onPress={() => navigation.navigate('register')}
                style={styles.loginBtnContainer}>
                <LoginIcon
                  name="user"
                  size={normalizeFontSize(16)}
                  style={[styles.textBrown, styles.loginIcon]}
                />
                <Text
                  style={[
                    styles.loginBtn,
                    {
                      fontFamily: 'Poppins-Regular',
                      fontSize: normalizeFontSize(12),
                    },
                  ]}>
                  {' '}
                  Register
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>

        <View style={styles.primaryMethodArea}>
          <View style={{alignSelf: 'flex-end'}}></View>
        </View>
      </View>

      {showModal ? (
        <Modal visible={showModal} transparent={false}>
          <View style={styles.modalView}>
            <TextInput placeholder="Search" style={styles.searchInput} />
            <Button title="Close" onPress={() => setShowModal(false)} />
          </View>
        </Modal>
      ) : null}
    </>
  );
};

export default LoginHeader;
