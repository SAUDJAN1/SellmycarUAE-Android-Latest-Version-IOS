// import React, { useState, useRef, useEffect } from 'react';
// import {
//   View,
//   Text,
//   TextInput,
//   ScrollView,
//   TouchableOpacity,
//   Alert,
//   ActivityIndicator,
//   Modal,
//   ToastAndroid,
//   StyleSheet,
// } from 'react-native';
// import { useNavigation } from '@react-navigation/native';
// import LinearGradient from 'react-native-linear-gradient';
// import AsyncStorage from '@react-native-async-storage/async-storage';
// import { verificationCodeApi } from '../api/UserProfile';
// import AppLogo from '../assets/svg/VerificationLogo.jsx';
// import { primaryColor } from '../utils/color';
// import styles from '../styles/registerLogin';

// const Verification = () => {
//   const [buyerId, setBuyerId] = useState('');
//   const [pin, setPin] = useState(['', '', '', '', '', '']);
//   const [showModal, setShowModal] = useState(false);
//   const navigation = useNavigation();
  
//   const inputRefs = useRef([]);

//   useEffect(() => {
//     const getID = async () => {
//       const getBuyerID = await AsyncStorage.getItem('userID');
//       console.log("Buyer ID is",getBuyerID);
//       if (getBuyerID) {
//         setBuyerId(getBuyerID);
        
//       } 
//     };
//     getID();
//   }, []);

//   const handlePinChange = (text, index) => {
//     // If pasted text length is 6, distribute it across the inputs
//     if (text.length === 6) {
//       const newPin = text.split('').slice(0, 6);
//       setPin(newPin);
//       newPin.forEach((digit, idx) => {
//         inputRefs.current[idx].setNativeProps({ text: digit });
//       });
//       return;
//     }
  
//     // Regular single digit input handling
//     const newPin = [...pin];
//     newPin[index] = text;
//     setPin(newPin);
  
//     if (text && index < 5) {
//       inputRefs.current[index + 1].focus();
//     }
  
//     if (index > 0 && !text) {
//       inputRefs.current[index - 1].focus();
//     }
//   };
  


//   const handlePaste = (event) => {
//     const pastedText = event.nativeEvent.text;
//     if (pastedText.length === 6) {
//       const newPin = pastedText.split('').slice(0, 6);
//       setPin(newPin);
//       inputRefs.current.forEach((ref, idx) => {
//         ref.setNativeProps({ text: newPin[idx] });
//       });
//     }
//   };

//   const VerificationFun = async () => {
//     const verification = pin.join('');
   
//     if (verification.length < 6) {
//       Alert.alert('Verification Required', 'Please Enter Complete Pin Code');
//       return;
//     }

//     setShowModal(true);
//     const { statusCode, data } = await verificationCodeApi({ buyerId, verification });

   

//     setShowModal(false);
//     if (data === 203) {
//       ToastAndroid.show('Please Enter Valid Pin Code', ToastAndroid.SHORT);
//       return;
//     } else if (data === 202) {
//       ToastAndroid.show('Pin Verified successfully, You can login Now', ToastAndroid.SHORT);
//       navigation.navigate('signin');
//     }
//   };

//   return (
//     <>
//       <LinearGradient colors={['#fff', '#EDF4FF']} style={{ flex: 1 }}>
//         <ScrollView>
//           <View style={[styles.registerContainer, { marginTop: 130, marginBottom: 100 }]}>
//             <View style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', marginBottom: 30 }}>
//               <AppLogo />
//             </View>
//             <View style={styles.registerWrapper}>
//               <View style={styles.formWrapper}>
//                 <View style={styles.formContainer}>
//                   <Text style={[styles.textCenter, styles.signupText, { fontSize: 15, color: primaryColor }]}>
//                     Email Verification
//                   </Text>
//                   <View style={styles2.pinContainer}>
//                     {pin.map((p, index) => (
//                       <TextInput
//                       key={index}
//                       style={styles2.pinInput}
//                       value={p}
//                       onChangeText={(text) => handlePinChange(text, index)}
//                       maxLength={6}
//                       keyboardType="numeric"
//                       ref={(ref) => inputRefs.current[index] = ref}
//                       onChange={handlePaste}
                    
//                     />
                    
//                     ))}
//                   </View>
//                   <View style={styles2.appBtnContainer}>
//                     <TouchableOpacity style={styles2.appBtn} onPress={VerificationFun}>
//                       <Text style={styles2.appBtnText}>Verify</Text>
//                     </TouchableOpacity>
//                   </View>
//                   <Modal
//                     visible={showModal}
//                     transparent={true}
//                     animationType="fade"
//                     onRequestClose={() => setShowModal(false)}>
//                     <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: 'rgba(0, 0, 0, 0.5)' }}>
//                       <View style={{ backgroundColor: '#fff', padding: 20, borderRadius: 10, alignItems: 'center' }}>
//                         <ActivityIndicator size="large" color="#A41D22" />
//                       </View>
//                     </View>
//                   </Modal>
//                   <View style={styles2.signUpDetails}>
//                     <View style={styles2.alreadyLogin}>
                      
//                     </View>
//                   </View>
//                 </View>
//               </View>
//             </View>
//           </View>
//         </ScrollView>
//          {/* Footer */}
//          <View style={styles.footer}>
//           <Text style={{fontSize: 12, color: 'black'}}>
//             Copyright 2024
//           </Text>
          
//           <Text style={{fontSize: 12, color: 'black'}}>
//             {' '}
//             All rights reserved.
//           </Text>
//         </View>
//       </LinearGradient>
//     </>
//   );
// };

// export default Verification;


// const styles2 = StyleSheet.create({
//   pinContainer: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     marginVertical: 20,
//   },
//   pinInput: {
//     borderBottomWidth: 1,
//     borderBottomColor: '#000',
//     width: 40,
//     fontSize: 18,
//     textAlign: 'center',
//     color:'black'
//   },
//   appBtnContainer: {
//     marginTop: 20,
//     alignItems: 'center',
//   },
//   appBtn: {
//     backgroundColor: '#00732F',
//     borderRadius: 5,
//     padding: 10,
//     width: '80%',
//   },
//   appBtnText: {
//     color: '#fff',
//     textAlign: 'center',
//     fontSize: 16,
//   },
//   signUpDetails: {
//     marginTop: 20,
//     alignItems: 'center',
//   },
//   alreadyLogin: {
//     flexDirection: 'row',
//     alignItems: 'center',
//   },
//   signUpDetailsText: {
//     fontSize: 12,
//     color: '#000',
//   },
//   footer: {
//     padding: 10,
//     alignItems: 'center',
//     borderTopWidth: 1,
//     borderTopColor: '#ddd',
//   },
// });


import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  ScrollView,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
  Modal,
  ToastAndroid,
  StyleSheet,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import LinearGradient from 'react-native-linear-gradient';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { verificationCodeApi } from '../api/UserProfile';
import AppLogo from '../assets/svg/VerificationLogo.jsx';
import { primaryColor } from '../utils/color';
import styles from '../styles/registerLogin';

const Verification = () => {
  const [buyerId, setBuyerId] = useState('');
  const [pin, setPin] = useState(['', '', '', '', '', '']);
  const [showModal, setShowModal] = useState(false);
  const navigation = useNavigation();
  
  const inputRefs = useRef([]);

  useEffect(() => {
    const getID = async () => {
      const getBuyerID = await AsyncStorage.getItem('userID');
      console.log("Buyer ID is",getBuyerID);
      if (getBuyerID) {
        setBuyerId(getBuyerID);
        
      } 
    };
    getID();
  }, []);

  const handlePinChange = (text, index) => {
    // If pasted text length is 6, distribute it across the inputs
    if (text.length === 6) {
      const newPin = text.split('').slice(0, 6);
      setPin(newPin);
      newPin.forEach((digit, idx) => {
        inputRefs.current[idx].setNativeProps({ text: digit });
      });
      return;
    }
  
    // Regular single digit input handling
    const newPin = [...pin];
    newPin[index] = text;
    setPin(newPin);
  
    if (text && index < 5) {
      inputRefs.current[index + 1].focus();
    }
  
    if (index > 0 && !text) {
      inputRefs.current[index - 1].focus();
    }
  };
  


  const handlePaste = (event) => {
    const pastedText = event.nativeEvent.text;
    if (pastedText.length === 6) {
      const newPin = pastedText.split('').slice(0, 6);
      setPin(newPin);
      inputRefs.current.forEach((ref, idx) => {
        ref.setNativeProps({ text: newPin[idx] });
      });
    }
  };

  const VerificationFun = async () => {
    const verification = pin.join('');
   
    if (verification.length < 6) {
      Alert.alert('Verification Required', 'Please Enter Complete Pin Code');
      return;
    }

    setShowModal(true);
    const { statusCode, data } = await verificationCodeApi({ buyerId, verification });

   

    setShowModal(false);
    if (data === 203) {
      ToastAndroid.show('Please Enter Valid Pin Code', ToastAndroid.SHORT);
      return;
    } else if (data === 202) {
      ToastAndroid.show('Pin Verified successfully, You can login Now', ToastAndroid.SHORT);
      navigation.navigate('signin');
    }
  };

  return (
    <>
      <LinearGradient colors={['#fff', '#EDF4FF']} style={{ flex: 1 }}>
        <ScrollView>
          <View style={[styles.registerContainer, { marginTop: 130, marginBottom: 100 }]}>
            <View style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', marginBottom: 30 }}>
              <AppLogo />
            </View>
            <View style={styles.registerWrapper}>
              <View style={styles.formWrapper}>
                <View style={styles.formContainer}>
                  <Text style={[styles.textCenter, styles.signupText, { fontSize: 15, color: primaryColor }]}>
                    Email Verification
                  </Text>
                  <View style={styles2.pinContainer}>
                    {pin.map((p, index) => (
                      <TextInput
                      key={index}
                      style={styles2.pinInput}
                      value={p}
                      onChangeText={(text) => handlePinChange(text, index)}
                      maxLength={6}
                      keyboardType="numeric"
                      ref={(ref) => inputRefs.current[index] = ref}
                      onChange={handlePaste}
                    
                    />
                    
                    ))}
                  </View>
                  <View style={styles2.appBtnContainer}>
                    <TouchableOpacity style={styles2.appBtn} onPress={VerificationFun}>
                      <Text style={styles2.appBtnText}>Verify</Text>
                    </TouchableOpacity>
                  </View>
                  <Modal
                    visible={showModal}
                    transparent={true}
                    animationType="fade"
                    onRequestClose={() => setShowModal(false)}>
                    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: 'rgba(0, 0, 0, 0.5)' }}>
                      <View style={{ backgroundColor: '#fff', padding: 20, borderRadius: 10, alignItems: 'center' }}>
                        <ActivityIndicator size="large" color="#A41D22" />
                      </View>
                    </View>
                  </Modal>
                  <View style={styles2.signUpDetails}>
                    <View style={styles2.alreadyLogin}>
                      
                    </View>
                  </View>
                </View>
              </View>
            </View>
          </View>
        </ScrollView>
         {/* Footer */}
         <View style={styles.footer}>
          <Text style={{fontSize: 12, color: 'black'}}>
            Copyright 2024
          </Text>
          
          <Text style={{fontSize: 12, color: 'black'}}>
            {' '}
            All rights reserved.
          </Text>
        </View>
      </LinearGradient>
    </>
  );
};

export default Verification;


const styles2 = StyleSheet.create({
  pinContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: 20,
  },
  pinInput: {
    borderBottomWidth: 1,
    borderBottomColor: '#000',
    width: 40,
    fontSize: 18,
    textAlign: 'center',
    color:'black'
  },
  appBtnContainer: {
    marginTop: 20,
    alignItems: 'center',
  },
  appBtn: {
    backgroundColor: '#00732F',
    borderRadius: 5,
    padding: 10,
    width: '80%',
  },
  appBtnText: {
    color: '#fff',
    textAlign: 'center',
    fontSize: 16,
  },
  signUpDetails: {
    marginTop: 20,
    alignItems: 'center',
  },
  alreadyLogin: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  signUpDetailsText: {
    fontSize: 12,
    color: '#000',
  },
  footer: {
    padding: 10,
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: '#ddd',
  },
});