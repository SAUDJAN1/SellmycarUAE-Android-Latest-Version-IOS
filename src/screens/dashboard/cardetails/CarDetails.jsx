import React, {useState, useEffect} from 'react';
import {
  SafeAreaView,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Dimensions,
  ToastAndroid,
  Alert,
  BackHandler,
  Modal,
  Button,
} from 'react-native';
import styles from './cardetails.js';
import BackArrow from '../../../assets/svg/BackArrow.jsx';
import CarDetailsCard from '../../../components/common/CarDetailsCard.jsx';
import {useNavigation} from '@react-navigation/native';
import {
  Add_evaluatePrice,
  Add_evaluateCounterPrice,
  getCarDetails,
  getHeighestBidFun,
  PurchaseCarDirectly,
} from '../../../api/CarEvaluation.jsx';
// Local Storage
import {useFocusEffect} from '@react-navigation/native';
import ArrowBack from 'react-native-vector-icons/Ionicons.js';
import {primaryColor} from '../../../utils/color.js';
import AsyncStorage from '@react-native-async-storage/async-storage';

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
const CarDetails = ({route}) => {
  const navigation = useNavigation();
  const [isAccountVerified, setIsAccountVerified] = useState(false);
  const screenHeight = Dimensions.get('screen').height;

  const {
    CarImages,
    evaluateID,
    buyerID,
    year,
    carMillage,
    metallic,
    carColor,
    fuelType,
    bodyType,
    transmissionType,
    serviceHistory,
    regionalSpecs,
    previousOwners,
    accidentalHistory,
    vehicalDescription,
    makeName,
    modelName,
    trimName,
    flagCode,
    vin,
    customerDemand,
    highestOffer,
    buyerValue,
    statusID,
    notes,
    carLookStatus,
    commission,
  } = route.params;

  const handleGoBack = () => {
    navigation.navigate(route.params.extraParam);
  };

  // ========== Use Effect to check the Buyer Send Offer or Not ======================
  const [modalVisible, setModalVisible] = useState(false);
  const [status, setStatus] = useState(false);
  const [allCarDetails, setAllCarsDetails] = useState([]);
  const [highestValue, setHighestValue] = useState(0);
  const [carSellingPrice, setCarSellingPrice] = useState(0);
  useFocusEffect(
    React.useCallback(() => {
      
      // ========== Check Account Verification Status ==========
      const checkAccountStatus = async () => {
        const isApproved = await AsyncStorage.getItem('isApproved');
        if (isApproved === 'true') {
          setIsAccountVerified(true);
        } else {
          setIsAccountVerified(false);
        }
      };
      checkAccountStatus();
      // ========== End of Account Verification ==========
  
      // Car Details here
     
      const getCarDetailsFun = async () => {
        try {
          await AsyncStorage.setItem('evaluateID', evaluateID.toString());
         
        } catch (error) {
          console.error('Error storing evaluateID:', error);
        }
        const JWTToken = await AsyncStorage.getItem('JWTToken');
        const {data} = await getCarDetails({buyerID, evaluateID, JWTToken});
        setAllCarsDetails(data);
        
      };

      getCarDetailsFun();

      Get_HeighestBid();

      // Add the back button handler
      const onBackPress = () => {
        handleGoBack();
        return true; // Prevent default behavior
      };

      BackHandler.addEventListener('hardwareBackPress', onBackPress);

      return () => {
        BackHandler.removeEventListener('hardwareBackPress', onBackPress);
      };

      // End of Car Details
    }, [buyerID, evaluateID]), // Add dependencies to the callback function
  );
  // ========= End of Buyer Send Offer or Not =============================

  // ================== Heighest Value get ================================
  useEffect(() => {
    const interval = setInterval(() => {
      Get_HeighestBid();
     
    }, 15000); // 15 seconds

    // Cleanup interval on component unmount
    return () => clearInterval(interval);
  }, [evaluateID]);
 
  const Get_HeighestBid = async () => {
    const JWTToken = await AsyncStorage.getItem('JWTToken');
    // Check if JWTToken exists
  if (!JWTToken) {
   
    return; // Stop execution if there's no JWT token
  }
    const {data} = await getHeighestBidFun({
      evaluateID,
      JWTToken,
    });
    
    setHighestValue(data.highestValue);
  };

  const OpenBuyNowModal = () => {
    if (highestValue > customerDemand + allCarDetails.commissionOnDemand) {
      setCarSellingPrice(highestValue);
    } else {
      setCarSellingPrice(customerDemand + allCarDetails.commissionOnDemand);
    }
    setModalVisible(true);
  };
  // ================= End of Heighest Value get ==============================


// =================== Purchase Car Directly click on Buy Now ====================

const PurchaseCar = async() => {
  const JWTToken = await AsyncStorage.getItem('JWTToken');
  const {data} = PurchaseCarDirectly(buyerID,evaluateID,carSellingPrice,JWTToken);

  if(data == 201){
    ToastAndroid.show('You have Purchased your vehicle successfully.Please submit your Payment as soon as possible', ToastAndroid.SHORT);
    setModalVisible(false);
    setHighestValue(0);
    navigation.navigate('Purchased');

  }else{
    // ToastAndroid.show('You are  late to purchase your selected vehical', ToastAndroid.SHORT);
    ToastAndroid.show('You have Purchased your vehicle successfully.Please submit your Payment as soon as possible', ToastAndroid.SHORT);
    setModalVisible(false);
    setHighestValue(0);
    navigation.navigate('Purchased');
  }

}



// ================== End of Purchase Car Directly click on Buy Now ============


  // ========================== Add Evaluate Price state ==========================
  const [value, setValue] = useState('');
  const handleAddPrice = text => {
    setValue(text);
  };
  const AddPrice = async () => {
    if (value == '') {
      ToastAndroid.show('Enter Bid Price', ToastAndroid.SHORT);
      return;
    } else if (value <= highestValue) {
      ToastAndroid.show(
        'Your Bid Should be greater than highest Bid Price',
        ToastAndroid.SHORT,
      );
      return;
    }
    const buyerID = await AsyncStorage.getItem('buyerID');
    const JWTToken = await AsyncStorage.getItem('JWTToken');
    const {data} = await Add_evaluatePrice({
      buyerID,
      evaluateID,
      value,
      JWTToken,
    });
    if (data == 200) {
    
      ToastAndroid.show(
        'Your Bid is successfully Updated.Now please wait for evaluation Time',
        ToastAndroid.SHORT,
      );
      
      setHighestValue(0)
      navigation.navigate('Bids');
    } else if (data == 201) {
      ToastAndroid.show(
        'Your Bid is successfully submitted.Now please wait for evaluation Time',
        ToastAndroid.SHORT,
      );
    
      setHighestValue(0)
      navigation.navigate('Bids');
    } else {
      Alert.alert('Your bid did not placed, Please contact with Administrator');
    }

    setValue('');
  };

  //============================ End of Add Evaluate Price ============================

  //============================ Counter Price Add ============================

  const AddCounterPrice = async () => {
    if (value == '') {
      ToastAndroid.show('Please Enter Your Demand', ToastAndroid.SHORT);
      return;
    }
    else if(value < customerDemand){
      ToastAndroid.show('Enter Counter Bid Price must be greater then customer demand', ToastAndroid.SHORT);
      return;
    }
    const buyerID = await AsyncStorage.getItem('buyerID');
    const JWTToken = await AsyncStorage.getItem('JWTToken');
    const {statusCode, data} = await Add_evaluateCounterPrice({
      buyerID,
      evaluateID,
      value,
      JWTToken,
    });
    if (statusCode == 200) {
     
      ToastAndroid.show(
        'Your Counter Bid is successfully submitted.Now please wait for the Customer Response',
        ToastAndroid.SHORT,
      );
      const buyerData = {buyerID: buyerID, evaluateID: evaluateID};
      setHighestValue(0)
      navigation.navigate('Bids');
    } else if (statusCode == 200 && data == 406) {
      Alert.alert('You are  late to submit your Counter Bid');
      const buyerData = {buyerID: buyerID, evaluateID: evaluateID};
      setHighestValue(0)
      navigation.navigate('lostbids');
    } else {
      Alert.alert('Your bid did not placed, Please contact with Administrator');
    }

    setValue('');
  };

  //============================End of Counter Price Add ============================

  return (
    <SafeAreaView style={{flex: 1}}>
      <KeyboardAvoidingView
        style={{flex: 1}}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 20}>
        <ScrollView style={{flex: 1}}>
          <View style={styles.searchArea}>
            <TouchableOpacity
              onPress={handleGoBack}
              style={styles.backContainer}>
              <View style={styles.backWrapper}>
                {/* <BackArrow /> */}
                {/* <Text style={[styles.backArrow]}>Back</Text> */}
                <ArrowBack
                  name="arrow-back"
                  size={normalizeFontSize(22)}
                  color={primaryColor}
                />
              </View>
            </TouchableOpacity>
            <View style={styles.carDetailsArea}>
              <Text style={styles.liveCarText}>Car Details</Text>
            </View>
            <View style={{marginRight: 11}}></View>
          </View>

          <View style={styles.cardContainer}>
            <CarDetailsCard
              flagCode={allCarDetails.carRegistrationNo}
              vin={allCarDetails.carChassisNumber}
              carMillage={allCarDetails.carMillage}
              year={allCarDetails.year}
              carColor={allCarDetails.carColor}
              fuelType={allCarDetails.fuelType}
              transmissionType={allCarDetails.transmissionType}
              serviceHistory={allCarDetails.serviceHistory}
              regionalSpecs={allCarDetails.regionalSpecs}
              previousOwners={allCarDetails.previousOwners}
              accidentalHistory={allCarDetails.accidentalHistory}
              vehicalDescription={allCarDetails.vehicalDescription}
              carTitle={`${allCarDetails.makeName} ${allCarDetails.trimName} ${allCarDetails.modelName}`}
              demand={allCarDetails.customerDemand}
              highestOffer={allCarDetails.highestValue}
              CarImages={CarImages}
              metallic={allCarDetails.metallic}
              bodyType={allCarDetails.bodyType}
              notes={allCarDetails.notes}
              carLookStatus={carLookStatus}
              statusID={statusID}
              listCarFeatures={allCarDetails.listCarFeatures}
            />
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
      <View style={styles.bottomView}>
      {statusID == 1 || statusID == 4 || statusID == 3 || statusID == 4  ? (
  <>
    <View style={styles.bottomLeft}>
      <Text style={[styles.inputText, {fontFamily: 'Poppins-Regular'}]}>
        Demand{' '}
        <Text
          style={[
            styles.amount,
            {
              fontFamily: 'Poppins-Regular',
              color: 'black',
              fontWeight: 'bold',
            },
          ]}>
          {customerDemand + commission} AED
        </Text>
      </Text>
      {statusID == 1 ? (
        <Text
          style={[styles.inputText, {fontFamily: 'Poppins-Regular'}]}>
          Highest Offer{' '}
          <Text
            style={[
              styles.amount,
              {
                fontFamily: 'Poppins-Regular',
                color: 'black',
                fontWeight: 'bold',
              },
            ]}>
            {highestValue} AED
          </Text>
        </Text>
      ) : (
        <Text
          style={[
            styles.amount,
            {fontFamily: 'Poppins-Regular'},
          ]}></Text>
      )}

      {/* ========== Only show input if account is verified ========== */}
      {isAccountVerified && (
        <TextInput
          style={styles.input}
          value={value}
          onChangeText={handleAddPrice}
          placeholder="Enter Your Offer"
          placeholderTextColor="#575757"
          keyboardType="numeric"
        />
      )}

      {/* ========== Show message if account is NOT verified ========== */}
      {!isAccountVerified && (
        <Text style={{color: '#F44336', fontSize: normalizeFontSize(10), fontFamily: 'Poppins-Regular', marginTop: 5}}>
          Account not verified. Please upload documents.
        </Text>
      )}
    </View>
    
    <View style={styles.bottomRight}>
      {/* ========== Only show buttons if account is verified ========== */}
      {isAccountVerified ? (
        <>
          {statusID == 1 || status == 2 ? (
            <TouchableOpacity
              style={styles.appBtnOutline}
              onPress={() => AddPrice()}>
              <Text
                style={[
                  styles.appBtnTextOutline,
                  {fontFamily: 'Poppins-Regular'},
                ]}>
                Make Offer
              </Text>
            </TouchableOpacity>
          ) : null}

          {statusID == 4 ? null : (
            <TouchableOpacity
              style={styles.appBtn}
              onPress={() => OpenBuyNowModal()}>
              <Text
                style={[
                  styles.appBtnText,
                  {fontFamily: 'Poppins-Regular'},
                ]}>
                Buy Now
              </Text>
            </TouchableOpacity>
          )}

          {statusID == 4 ? (
            <TouchableOpacity
              style={styles.appBtnOutline}
              onPress={() => AddCounterPrice()}>
              <Text
                style={[
                  styles.appBtnTextOutline,
                  {fontFamily: 'Poppins-Regular'},
                ]}>
                Counter Offer
              </Text>
            </TouchableOpacity>
          ) : null}
        </>
      ) : (
        <TouchableOpacity
          style={[styles.appBtn, {backgroundColor: '#F44336'}]}
          onPress={() => navigation.navigate('upload')}>
          <Text
            style={[
              styles.appBtnText,
              {fontFamily: 'Poppins-Regular'},
            ]}>
            Verify Account
          </Text>
        </TouchableOpacity>
      )}
    </View>
  </>
) : (
          <>
            <View style={[styles.bottomLeft, {display: 'flex', gap: 2}]}>
              <Text style={[styles.inputText, {fontFamily: 'Poppins-Regular'}]}>
                Demand{' '}
                <Text
                  style={[styles.amount, {fontWeight: '700', color: 'black'}]}>
                  {customerDemand + allCarDetails.commissionOnDemand} AED
                </Text>
              </Text>
              <Text style={[styles.inputText, {fontFamily: 'Poppins-Regular'}]}>
                Your Offer{' '}
                <Text
                  style={[
                    styles.amount,
                    {
                      color: primaryColor,
                      fontFamily: 'Poppins-Regular',
                      fontWeight: '700',
                    },
                  ]}>
                  {buyerValue ? buyerValue : 0} AED
                </Text>
              </Text>
            </View>
            <View style={styles.bottomRight}>
              <Text style={styles.inputText}>
                <Text style={[styles.amount, {fontFamily: 'Poppins-Regular'}]}>
                  Status
                </Text>
              </Text>
              <Text
                style={[
                  styles.inputText,
                  {
                    fontFamily: 'Poppins-Regular',
                    fontWeight: '700',
                    color: 'black',
                  },
                ]}>
                {statusID == 10 ? 'Lost Bid' : null}
                {statusID == 2 ? 'Please Wait for Client Approval' : null}
                {statusID == 3 ? 'Please Wait for Approval' : null}
                {statusID == 7 ? 'Payment Due' : null}
                {statusID == 8 ? 'Invoice Paid' : null}
                {statusID == 9 ? 'Delivered' : null}
                {statusID == 5 ? 'Revised Bid, Please wait for approval' : null}
              </Text>
            </View>
          </>
        )}
      </View>

      {/* Open Buy Now Modal */}
      <Modal
        animationType="fade"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}>
        <View style={styles.modalOverlay}>
          <View style={styles.modalView}>
            <View style={styles.modalHeader}>
              <Text style={styles.headerText}>Purchase Vehicle</Text>
              <TouchableOpacity onPress={() => setModalVisible(false)}>
                <Text style={styles.closeText}>✖</Text>
              </TouchableOpacity>
            </View>

            <Text style={styles.modalBodyText}>
              Are you sure you want to Purchase vehicle directly at the Price of{' '}
              <Text style={styles.priceText}>{carSellingPrice}</Text> ?
            </Text>

            <View style={styles.modalFooter}>
              <TouchableOpacity
                style={styles.buttonYes}
                onPress={() => PurchaseCar()}>
                <Text style={styles.buttonText}>Yes</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.buttonNo}
                onPress={() => setModalVisible(false)}>
                <Text style={styles.buttonText}>No</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
};

export default CarDetails;
