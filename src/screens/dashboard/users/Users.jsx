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
  FlatList,
  Dimensions,
  Linking,
  Platform,
  Alert
} from 'react-native';
import React, {useEffect, useState} from 'react';
import styles from './users.js';
import {useNavigation} from '@react-navigation/native';
import BackArrow from '../../../assets/svg/BackArrow.jsx';
import {primaryColor} from '../../../utils/color.js';
import ArrowBack from 'react-native-vector-icons/Ionicons.js';
import CustomInput from '../../../components/common/CustomInput.jsx';
import {launchImageLibrary} from 'react-native-image-picker';
import {useFocusEffect} from '@react-navigation/native';
import {
  GetAllUserRoles,
  buyerRegistrationByDealer,
  GetBusinessAllUsers,
  getBusinessDocuments,
} from '../../../api/UserProfile.jsx';

// Local Storage
import AsyncStorage from '@react-native-async-storage/async-storage';

// Icons
import NameIcon from '../../../assets/svg/NameIcon.jsx';
import EditIcon from '../../../assets/svg/EditIcon.jsx';
import EmailIcon from '../../../assets/svg/EmailIcon.jsx';
import Password from '../../../assets/svg/PasswordIcon.jsx';
import JobTitleIcon from '../../../assets/svg/JobTitleIcon.jsx';
import Icon from 'react-native-vector-icons/FontAwesome';
import DownIcon from 'react-native-vector-icons/AntDesign.js';
import Role from '../../../assets/svg/PencilEdit.jsx';
import LoadingIndicator from '../../../components/common/LoadingIndicator.jsx';

// End of User Card Component

const screenHeight = Dimensions.get('window').height;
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
const Users = () => {
  const [buyerID, setBuyerID] = useState(0);
  const [isVerified, setIsVerified] = useState(false);
  // Change User Status
  const ChangeUserStatus = async item => {
    if (item.inActive == false) {
      item.inActive = true;
    } else {
      item.inActive = false;
    }

    const bussinessID = item.bussinessID;
    const buyerID = item.buyerID;
    const name = item.buyerName;
    const email = item.buyerEmail;
    const phone = item.buyerPhone;
    const designation = item.designation;
    const password = item.buyerPassword;
    const roleId = item.roleID;
    const remarks = item.remarks;
    const inActive = item.inActive;

    // setIsLoading(true);
    const JWTToken = await AsyncStorage.getItem('JWTToken');
    const {userData} = await buyerRegistrationByDealer({
      bussinessID,
      buyerID,
      name,
      email,
      phone,
      designation,
      password,
      roleId,
      remarks,
      inActive,
      JWTToken
    });
    // setIsLoading(false);

    if (userData === 200) {
      ToastAndroid.show(
        'Status has been changed Successfully',
        ToastAndroid.SHORT,
      );
      GetBusinessAllUsersFun();
    } else {
      ToastAndroid.show('Please Contact Administrator ', ToastAndroid.SHORT);
    }
  };

  // End of Change User Status

  const [isLoading, setIsLoading] = useState(false);

  const [modalVisible, setModalVisible] = useState(false);
  const navigation = useNavigation();

  // User Role Get from API
  const [options, setOptions] = useState([]);
  const GetUserRoles = async () => {
    const buyerID = await AsyncStorage.getItem('buyerID');
    const JWTToken = await AsyncStorage.getItem('JWTToken');

    const {statusCode, userRolesData} = await GetAllUserRoles({buyerID,JWTToken});

    if (statusCode == 200) {
      setOptions(userRolesData);
    } else {
    }
  };
  useEffect(() => {
    GetUserRoles();
  }, []);

  // End of Get User Role

  // ============================== Get Business All Users ==============================

  const [businessUsers, setBusinessUsers] = useState([]);
  const [filteredData, setFilteredData] = useState([]);
  const [searchByRole, setSearchByRole] = useState('');
  const GetBusinessAllUsersFun = async () => {
    setIsLoading(true);
    const buyerID = await AsyncStorage.getItem('buyerID');
    const bussinessID = await AsyncStorage.getItem('bussinessID');
    const JWTToken = await AsyncStorage.getItem('JWTToken');

    const {statusCode, userRolesData} = await GetBusinessAllUsers({
      bussinessID,
      buyerID,
      JWTToken
    });

    if (statusCode === 200) {
      setBusinessUsers(userRolesData);
      setFilteredData(userRolesData);
      setIsLoading(false);
    }

    setIsLoading(false);
  };
  // ========== Check Verification Status ==========
const checkVerificationStatus = async () => {
  try {
    const bussinessID = await AsyncStorage.getItem('bussinessID');
    const JWTToken = await AsyncStorage.getItem('JWTToken');
    const isApproved = await AsyncStorage.getItem('isApproved');

    // If business is approved
    if (isApproved === 'true') {
      setIsVerified(true);
      return;
    }

    // Check if documents are uploaded
    const result = await getBusinessDocuments({
      businessID: parseInt(bussinessID, 10),
      JWTToken,
    });

    if (result.statusCode === 200 && result.data && result.data.length >= 2) {
      // Documents uploaded - consider as verified for adding users
      setIsVerified(true);
    } else {
      setIsVerified(false);
    }
  } catch (error) {
    console.error('Error checking verification:', error);
    setIsVerified(false);
  }
};

  // useEffect(() => {
  //   GetBusinessAllUsersFun();
  // }, []);

  useFocusEffect(
    React.useCallback(() => {
      GetBusinessAllUsersFun();
      checkVerificationStatus(); // Add this line
      setSearchByRole('');
    }, []),
  );

  const setClearFilter = () =>{
    setSearchByRole('');
    setBusinessUsers(filteredData);
  }

  // ==============================End of Get Business All Users ==============================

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

  const [designation, setDesignation] = useState('');
  const handleDesignation = text => {
    setDesignation(text);
  };

  const [email, setEmail] = useState('');
  const [errorEmail, setErrorEmail] = useState(false);
  const handleEmail = text => {
    setEmail(text);
    if (!errorEmail) setErrorEmail(true);
  };

  const [phone, setPhone] = useState('');
  const [errorPhone, setErrorPhone] = useState(false);
  const handlePhone = text => {
    setPhone(text);
    if (!errorPhone) setErrorPhone(true);
  };

  const [password, setPassword] = useState('');
  const [errorPassword, setErrorPassword] = useState(false);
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

  const [remarks, setRemarks] = useState('');
  const handleRemarks = text => {
    setRemarks(text);
  };

  // Designation Section
  const [modalVisible1, setModalVisible1] = useState(false);
  const [role, setRole] = useState('');
  const [designationError, setDesignationError] = useState(false);

  const handleSelectOption = option => {
    setRole(option);
    setModalVisible1(false);
    setDesignationError(false);
    // You can perform any other actions here, such as updating state or calling an API
  };

  // End of Designation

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

  console.log(profileImage);
  // End of profile image

  const handleFAQ = async () => {
    const bussinessID = await AsyncStorage.getItem('bussinessID');
    
    
    if (
      name === '' ||
      email === '' ||
      phone === '' ||
      designation === '' ||
      password === '' ||
      role === ''
     
    ) {
      ToastAndroid.show('Please fill all the fields', ToastAndroid.SHORT);
      return;
    }else {
      const roleId = role.userRoleID;
      const inActive = false;
      const JWTToken = await AsyncStorage.getItem('JWTToken');
      const {userData} = await buyerRegistrationByDealer({
        bussinessID,
        buyerID,
        name,
        email,
        phone,
        designation,
        password,
        roleId,
        remarks,
        inActive,
        JWTToken
      });

      // setIsLoading(false)

      if (userData == -208) {
        ToastAndroid.show(
          'Your given Email is already exists ',
          ToastAndroid.SHORT,
        );
      } else if (userData == -209) {
        ToastAndroid.show(
          'Your given Phone Number is already exists ',
          ToastAndroid.SHORT,
        );
      } else {
        setName('');
        setDesignation('');
        setEmail('');
        setPhone('');
        setRole('');
        setPassword('');
        setRemarks('');
        setModalVisible(false);
        GetBusinessAllUsersFun();
      }
    }
  };

  // ======================== Update User ========================

  const [editableValue, setEditableValue] = useState(true);
  const updateUser = item => {
    setModalVisible(true);

    setName(item.buyerName);
    setDesignation(item.designation);
    setEmail(item.buyerEmail);
    setPhone(item.buyerPhone);
    setRole({userRole: item.userRole, userRoleID: item.roleID});
    setPassword(item.buyerPassword);
    setRemarks(item.remarks);
    setBuyerID(item.buyerID);

    setEditableValue(false);
  };

  // ======================== End of Update User ========================

  // Search by Role
  const [modalVisible2, setModalVisible2] = useState(false);

  const handleSearchByRole = text => {
    setSearchByRole(text);

    if (text) {
      const filteredResult = filteredData.filter(item =>
        item.userRole.includes(text.userRole),
      );
      setBusinessUsers(filteredResult);
    } else {
      setBusinessUsers(filteredData);
      setSearchByRole('');
    }

    setModalVisible2(false);
  };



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

// ================= Email function here ==============




const openMailApp = async (email) => {
  const mailUrl = `mailto:${email}`;
  
  try {
    const canOpenMailUrl = await Linking.canOpenURL(mailUrl);
    if (canOpenMailUrl) {
      await Linking.openURL(mailUrl);
      return;
    }

    // Check for specific email apps (like Gmail) as a fallback
    const fallbackUrls = [
      'com.google.android.gm', // Gmail package name for Android
      'message:', // iOS default mail app
    ];

    for (const url of fallbackUrls) {
      const canOpenFallbackUrl = await Linking.canOpenURL(url);
      if (canOpenFallbackUrl) {
        if (Platform.OS === 'android') {
          await Linking.openURL(`mailto:${email}`);
        } else {
          await Linking.openURL('message:');
        }
        return;
      }
    }

    Alert.alert('Error', 'Email app is not available');
  } catch (err) {
    console.error('An error occurred', err);
    Alert.alert('Error', 'An unexpected error occurred');
  }
};
// ===================== End of Email function here ===========










  return (
    <SafeAreaView style={{flex: 1}}>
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
          <Text style={styles.liveCarText}>Users</Text>
        </View>
        <View style={{marginRight: 11}}></View>
      </View>

      <View style={styles.notificationTop}>
        <Text
          style={{
            fontSize: normalizeFontSize(15),
            color: 'black',
            fontWeight: '600',
            fontFamily: 'Poppins-Medium',
          }}>
          Users list
        </Text>
        <TouchableOpacity
  style={[
    styles.savebtn,
    !isVerified && {backgroundColor: '#ccc'}, // Gray color when disabled
  ]}
  disabled={!isVerified}
  onPress={() => {
    if (!isVerified) {
      ToastAndroid.show('Please upload documents first', ToastAndroid.SHORT);
      return;
    }
    setModalVisible(true);
    setName('');
    setDesignation('');
    setEmail('');
    setPhone('');
    setRole('');
    setPassword('');
    setRemarks('');
    setEditableValue(true);
  }}>
  <Text
    style={{
      color: '#fff',
      textAlign: 'center',
      fontFamily: 'Poppins-Medium',
      fontSize: normalizeFontSize(10),
    }}>
    {isVerified ? 'Add New User' : '🔒 Add New User'}
  </Text>
</TouchableOpacity>
      </View>

      {/* Designation Section */}
      <View style={styles.notificationTop}>
        <TouchableOpacity
          onPress={() => setModalVisible2(true)}
          style={[
            styles.inputContainer,
            {backgroundColor: '#fff', width: '80%'},
          ]}>
          <Text style={styles.icon}>
            <NameIcon />
          </Text>
          <TextInput
            placeholder="Search by Role"
            value={searchByRole.userRole}
            placeholderTextColor="#575757"
            editable={false}
            style={[styles.input, {fontFamily: 'Poppins-Medium'}]}
          />
          <Text style={styles.icon}>
            <DownIcon name="down" />
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={()=>setClearFilter()}
          style={[
            styles.inputContainer,
            {backgroundColor: primaryColor, width: '20%',height:'80%'},
          ]}>
          <Text style={{color:'#fff',textAlign:'center',fontSize:normalizeFontSize(10)}}>Clear</Text>
        </TouchableOpacity>
        <Modal
          animationType="fade"
          transparent={true}
          visible={modalVisible2}
          onRequestClose={() => setModalVisible2(false)}>
          <TouchableOpacity
            style={styles.modalOverlay}
            activeOpacity={1}
            onPress={() => setModalVisible2(false)}>
            <View style={styles.modalContent}>
              {options.map((option, index) => (
                <TouchableOpacity
                  key={index}
                  style={styles.option}
                  onPress={() => handleSearchByRole(option)}>
                  <Text style={{color: '#7a7a7a',fontFamily:'Poppins-Medium', fontSize: normalizeFontSize(12),backgroundColor:'#f3f3f3',padding:normalizeFontSize(8),borderRadius:normalizeFontSize(3)}}>
                    {option.userRole}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </TouchableOpacity>
        </Modal>
      </View>

      {/* End of Designation */}

      {/* Show User Card */}

      <LoadingIndicator visible={isLoading} />
      {!isLoading && (
        <FlatList
          data={businessUsers}
          renderItem={({item}) => (
            <View style={styles.cardContainer}>
              <View style={styles.notificationCard}>
                <View style={styles.title}>
                 
                </View>
                <View style={styles.notificationInner}>
                  <View style={styles.helpLeft}>
                  
                    <TouchableOpacity>
                      <Text
                        style={[
                          styles.textBlack,
                          {
                            fontSize: normalizeFontSize(8),
                            fontWeight: '600',
                            fontFamily: 'Poppins-Medium',
                          },
                        ]}>
                        {item.buyerName}
                      </Text>
                    </TouchableOpacity>
                  </View>
                  <View style={styles.helpRight}>
                    <TouchableOpacity>
                      <Text
                        style={[
                          styles.textGray,
                          {
                            fontSize: normalizeFontSize(8),
                            textAlign: 'left',
                            fontFamily: 'Poppins-Medium',
                          },
                        ]}>
                        {item.userRole}
                      </Text>
                    </TouchableOpacity>
                  </View>
                  <View style={styles.helpRight}>
                    <TouchableOpacity onPress={() => openMailApp(item.buyerEmail)}>
                      <Text
                        style={[
                          styles.textGray,
                          {
                            fontSize: normalizeFontSize(8),
                            textAlign: 'left',
                            fontFamily: 'Poppins-Medium',
                          },
                        ]}>
                        {item.buyerEmail}
                      </Text>
                    </TouchableOpacity>
                  </View>
                  <View style={styles.helpRight}>
                    <TouchableOpacity onPress={() => makeCall(item.buyerPhone)}>
                      <Text
                        style={[
                          styles.textGray,
                          {
                            fontSize: normalizeFontSize(8),
                            textAlign: 'right',
                            marginRight: 2,
                            fontFamily: 'Poppins-Medium',
                          },
                        ]}>
                        {item.buyerPhone}
                      </Text>
                    </TouchableOpacity>
                  </View>
                </View>

                <View
                  style={{
                    display: 'flex',
                    flexDirection: 'row',
                    alignItems: 'center',
                    justifyContent: 'flex-end',
                  }}>
                  <TouchableOpacity onPress={() => updateUser(item)}>
                    <Text
                      style={[
                        styles.textBlack,
                        {
                         
                          marginBottom: 5,
                          marginLeft: 5,
                       
                        },
                      ]}>
                      <EditIcon />
                    </Text>
                  </TouchableOpacity>
                  <TouchableOpacity onPress={() => ChangeUserStatus(item)}>
                    <Text
                      style={[
                        styles.textBlack,
                        {
                          fontSize: normalizeFontSize(10),
                          padding: 5,
                          paddingLeft: 10,
                          paddingRight: 10,
                          marginBottom: 5,
                          backgroundColor: primaryColor,
                          color: '#fff',
                          borderRadius: 5,
                          marginLeft: 10,
                          marginRight: 5,
                          fontFamily: 'Poppins-Medium',
                        },
                      ]}>
                      {item.inActive ? 'Activate' : 'Deactivate'}
                    </Text>
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          )}
          keyExtractor={item => item.buyerID}
          ListEmptyComponent={() => (
            <View
              style={{
                flex: 1,
                justifyContent: 'center',
                alignItems: 'center',
                marginTop: screenHeight / 4,
              }}>
              <Text style={{fontSize: normalizeFontSize(12), color: 'black'}}>
                No User Available
              </Text>
            </View>
          )}
        />
      )}

      {/* End of Show User Card */}

      {/* FORM */}

      <View style={styles.container}>
        <Modal
          animationType="slide"
          transparent={true}
          visible={modalVisible}
          onRequestClose={() => {
            setModalVisible(!modalVisible);
          }}>
          <View style={styles.centeredView}>
            <View style={styles.modalView}>
              <TouchableOpacity
                style={styles.closeButton}
                onPress={() => {
                  setModalVisible(!modalVisible);
                }}>
                <Text style={styles.closeButtonText}>X</Text>
              </TouchableOpacity>

              {/* <Text style={styles.faqFormTagLine}>Add New User</Text> */}

              <ScrollView style={{padding: 5, width: '100%'}}>
                <CustomInput
                  placeholder="Full Name"
                  icon={<NameIcon />}
                  value={name}
                  onChangeText={handleName}
                  isValid={false}
                  faqborder={true}
                />
                <CustomInput
                  placeholder="Designation"
                  icon={<JobTitleIcon />}
                  value={designation}
                  onChangeText={handleDesignation}
                  isValid={false}
                  faqborder={true}
                />
                <CustomInput
                  placeholder="Email"
                  icon={<EmailIcon />}
                  value={email}
                  onChangeText={handleEmail}
                  isValid={errorEmail && email.length < 2 ? true : false}
                  faqborder={true}
                  keyboardType="email-address"
                  editable={editableValue}
                />
                 {errorEmail &&
                !email
                  .toLowerCase()
                  .match(
                    /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|.(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/,
                  ) ? (
                  <Text style={styles.errorMsg}>Valid Email Required</Text>
                ) : null}
                <CustomInput
                  placeholder="Phone"
                  phoneCode={971}
                  value={phone}
                  onChangeText={handlePhone}
                  isValid={errorPhone && phone.length !== 9 ? true : false}
                  faqborder={true}
                  keyboardType="phone-pad"
                />
                 {errorPhone && phone.length !== 9 ? (
                  <Text style={styles.errorMsg}>Valid Phone Number is required</Text>
                ) : null}

                {/* Designation Section */}
                <View>
                  <TouchableOpacity
                    onPress={() => setModalVisible1(true)}
                    style={styles.inputContainer}>
                    <Text style={styles.icon}>
                      <NameIcon />
                    </Text>
                    <TextInput
                      placeholder="Select Role"
                      value={role.userRole}
                      placeholderTextColor="#575757"
                      editable={false}
                      style={styles.input}
                    />
                    <Text style={styles.icon}>
                      <DownIcon name="down" />
                    </Text>
                  </TouchableOpacity>
                  <Modal
                    animationType="fade"
                    transparent={true}
                    visible={modalVisible1}
                    onRequestClose={() => setModalVisible1(false)}>
                    <TouchableOpacity
                      style={styles.modalOverlay}
                      activeOpacity={1}
                      onPress={() => setModalVisible1(false)}>
                      <View style={styles.modalContent}>
                        {options.map((option, index) => (
                          <TouchableOpacity
                            key={index}
                            style={styles.option}
                            onPress={() => handleSelectOption(option)}>
                            <Text style={{color: '#7a7a7a',fontFamily:'Poppins-Medium', fontSize: normalizeFontSize(12),backgroundColor:'#f3f3f3',padding:normalizeFontSize(8),borderRadius:normalizeFontSize(3)}}>
                              {option.userRole}
                            </Text>
                          </TouchableOpacity>
                        ))}
                      </View>
                    </TouchableOpacity>
                  </Modal>
                </View>

                {/* End of Designation */}

                <CustomInput
                  placeholder="Password"
                  icon={<Password />}
                  value={password}
                  onChangeText={handlePassword}
                  isValid={!!errorPassword}
                  faqborder={true}
                />
                 {errorPassword ? (
                  <Text style={styles.errorMsg}>{errorPassword}</Text>
                ) : null}

                <CustomInput
                  placeholder="Remarks"
                  icon={<Role />}
                  value={remarks}
                  onChangeText={handleRemarks}
                  isValid={false}
                  faqborder={true}
                />

                <View style={styles1.appBtnContainer}>
                  <TouchableOpacity style={styles1.appBtn} onPress={handleFAQ}>
                    <Text style={styles1.appBtnText}>Save User</Text>
                  </TouchableOpacity>
                </View>
              </ScrollView>
            </View>
          </View>
        </Modal>
      </View>

      {/* END OF FORM */}
    </SafeAreaView>
  );
};

// Add navigationOptions to hide bottom tab navigator
Users.options = {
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
    padding: 10,
    borderRadius: 5,
    // marginTop:10
  },
  appBtnText: {
    textAlign: 'center',
    color: '#fff',
    fontSize: normalizeFontSize(11),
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
export default Users;
