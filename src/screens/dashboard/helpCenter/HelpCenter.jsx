import {
  SafeAreaView,
  View,
  Text,
  TextInput,
  Image,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  ToastAndroid,
  Modal,
} from 'react-native';
import React, {useState} from 'react';
import styles from './helpcenter.js';
import {useNavigation} from '@react-navigation/native';
import BackArrow from '../../../assets/svg/BackArrow.jsx';
import HelpCenterCard from '../../../components/common/HelpCenterCard.jsx';
import {primaryColor} from '../../../utils/color.js';
import CustomInput from '../../../components/common/CustomInput.jsx';
import ArrowBack from 'react-native-vector-icons/Ionicons.js';

// Icons
import NameIcon from '../../../assets/svg/NameIcon.jsx';
import BusinessIcon from '../../../assets/svg/BusinessIcon.jsx';
import EmailIcon from '../../../assets/svg/EmailIcon.jsx';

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
  if(deviceWidth >= 768){
  return Math.round(size * scale * 1);
  }else{
    return Math.round(size * scale);
  }
};
const HelpCenter = () => {
  const [modalVisible, setModalVisible] = useState(false);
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

  return (
    <SafeAreaView>
      <ScrollView>
        {/* <AppHeader /> */}
        <View style={styles.searchArea}>
        <TouchableOpacity onPress={handleGoBack} style={styles.backContainer}>
            <View style={styles.backWrapper}>
              {/* <BackArrow /> */}
              {/* <Text style={[styles.backArrow]}>Back</Text> */}
              <ArrowBack name="arrow-back" size={normalizeFontSize(25)} color={primaryColor} />
            </View>
          </TouchableOpacity>
          <View style={styles.carDetailsArea}>
            <Text style={styles.liveCarText}>Help Center</Text>
          </View>
          <View style={{marginRight: 11}}></View>
        </View>

        <View style={styles.notificationTop}>
          <Text style={{fontSize: normalizeFontSize(12), color: 'black', fontWeight: '700'}}>
            FAQs
          </Text>
        </View>

        <View style={styles.cardContainer}>
          <HelpCenterCard
            title="How do I search for available vehicles on the website?"
            description="Check out the 2024 Chevrolet Silverado 1500 just added to our inventory! hello hi by help center and much more"
            active={true}
          />
          <HelpCenterCard
            title="How do I search for available vehicles on the website?"
            description="Check out the 2024 Chevrolet Silverado 1500 just added to our inventory! hello hi by help center and much more"
            active={false}
          />

          <HelpCenterCard
            title="How do I search for available vehicles on the website?"
            description="Check out the 2024 Chevrolet Silverado 1500 just added to our inventory! hello hi by help center and much more"
            active={false}
          />

          <HelpCenterCard
            title="How do I search for available vehicles on the website?"
            description="Check out the 2024 Chevrolet Silverado 1500 just added to our inventory! hello hi by help center and much more"
            active={false}
          />

          <HelpCenterCard
            title="How do I search for available vehicles on the website?"
            description="Check out the 2024 Chevrolet Silverado 1500 just added to our inventory! hello hi by help center and much more"
            active={false}
          />

          <HelpCenterCard
            title="How do I search for available vehicles on the website?"
            description="Check out the 2024 Chevrolet Silverado 1500 just added to our inventory! hello hi by help center and much more"
            active={false}
          />

          <HelpCenterCard
            title="How do I search for available vehicles on the website?"
            description="Check out the 2024 Chevrolet Silverado 1500 just added to our inventory! hello hi by help center and much more"
            active={false}
          />
        </View>

        {/* FORM */}

        <View style={styles.container}>
        

          <TouchableOpacity onPress={()=>navigation.navigate('feedback')}>
            <Text style={styles.triggerText}>
              Can’t find the answers you are looking for?
            </Text>
          </TouchableOpacity>

       
        </View>

        {/* END OF FORM */}
      </ScrollView>
    </SafeAreaView>
  );
};

// Add navigationOptions to hide bottom tab navigator
HelpCenter.options = {
  tabBarVisible: false,
};

const styles1 = StyleSheet.create({
  container: {
    display: 'flex',
    // backgroundColor: 'orange',
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderColor: '#575757',
    borderWidth: 0.3,
    borderRadius: 5,
  },
  input: {
    // flex: 1,
    // height: 120,
    marginLeft: 15,
    color: 'black',
    fontSize: 10,
    // backgroundColor: 'green',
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
    width: 132,
    padding: 8,
    borderRadius: 5,
    // marginTop:10
  },
  appBtnText: {
    textAlign: 'center',
    color: '#fff',
    fontSize: 12,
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
export default HelpCenter;
