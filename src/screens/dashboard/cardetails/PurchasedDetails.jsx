import React, {useState} from 'react';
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
} from 'react-native';
import styles from './cardetails.js';
import BackArrow from '../../../assets/svg/BackArrow.jsx';
import CarDetailsCard from '../../../components/common/CarDetailsCard.jsx';

import {useNavigation} from '@react-navigation/native';
import {
  Add_evaluatePrice,
  Add_evaluateCounterPrice,
  getPurchasedCarDetails,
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
const PurchasedDetails = ({route}) => {
  const navigation = useNavigation();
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
  } = route.params;

  const handleGoBack = () => {
    navigation.navigate(route.params.extraParam);
  };

  // ========== Use Effect to check the Buyer Send Offer or Not ======================
  const [status, setStatus] = useState(false);
  const [allCarDetails, setAllCarsDetails] = useState([]);
  useFocusEffect(
    React.useCallback(() => {
      // Car Details here

      const getCarDetailsFun = async () => {
        const JWTToken = await AsyncStorage.getItem('JWTToken');
        const {statusCode, data} = await getPurchasedCarDetails({
          buyerID,
          evaluateID,
          JWTToken
        });
        setAllCarsDetails(data);
       
      };

      getCarDetailsFun();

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

  // ========================== Add Evaluate Price state ==========================
  const [value, setValue] = useState('');
  const handleAddPrice = text => {
    setValue(text);
  };
  const AddPrice = async () => {
    if (value == '') {
      ToastAndroid.show('Enter Bid Price', ToastAndroid.SHORT);
      return;
    } else if (value < highestOffer) {
      ToastAndroid.show(
        'Your Bid Should be greater than highest Bid Price',
        ToastAndroid.SHORT,
      );
      return;
    }
    const buyerID = await AsyncStorage.getItem('buyerID');
    const JWTToken = await AsyncStorage.getItem('JWTToken');
    const {statusCode, data} = await Add_evaluatePrice({
      buyerID,
      evaluateID,
      value,
      JWTToken
    });
    if (data == 201) {
     
      ToastAndroid.show(
        'Your Bid is successfully submitted.Now please wait for evaluation Time',
        ToastAndroid.SHORT,
      );

      navigation.navigate('Bids');
    } else if (data == 406) {
      Alert.alert('You are  late to submit your Bid');

      navigation.navigate('lostbids');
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
   
    const buyerID = await AsyncStorage.getItem('buyerID');
    const JWTToken = await AsyncStorage.getItem('JWTToken');
    const {statusCode, data} = await Add_evaluateCounterPrice({
      buyerID,
      evaluateID,
      value,
      JWTToken
    });
    if (statusCode == 200) {
      
      ToastAndroid.show(
        'Your Counter Bid is successfully submitted.Now please wait for the Customer Response',
        ToastAndroid.SHORT,
      );
     

      navigation.navigate('Bids');
    } else if (statusCode == 200 && data == 406) {
      Alert.alert('You are  late to submit your Counter Bid');
   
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
                  size={normalizeFontSize(25)}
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
        {statusID == 1 || statusID == 4 ? (
          <>
            <View style={styles.bottomLeft}>
              <Text style={[styles.inputText, {fontFamily: 'Poppins-Regular'}]}>
                Demand{' '}
                <Text style={[styles.amount, {fontFamily: 'Poppins-Regular'}]}>
                  {customerDemand} AED
                </Text>
              </Text>

              <TextInput
                style={styles.input}
                value={value}
                onChangeText={handleAddPrice}
                placeholder="Enter Your Offer"
                placeholderTextColor="#575757"
                keyboardType="numeric"
              />
            </View>
            <View style={styles.bottomRight}>
              {statusID == 1 ? (
                <Text
                  style={[styles.inputText, {fontFamily: 'Poppins-Regular'}]}>
                  Highest Offer{' '}
                  <Text
                    style={[styles.amount, {fontFamily: 'Poppins-Regular'}]}>
                    {highestOffer} AED
                  </Text>
                </Text>
              ) : (
                <Text
                  style={[
                    styles.amount,
                    {fontFamily: 'Poppins-Regular'},
                  ]}></Text>
              )}

              {statusID == 1 ? (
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
            </View>
          </>
        ) : (
          <>
            <View style={[styles.bottomLeft, {display: 'flex', gap: 2,width:'50%'}]}>
              <Text style={[styles.inputText, {fontFamily: 'Poppins-Regular'}]}>
                
              </Text>
              <Text style={[styles.inputText, {fontFamily: 'Poppins-Regular'}]}>
                Sold At:{'  '}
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
              <Text style={[styles.inputText, {fontFamily: 'Poppins-Regular'}]}>
                VAT:{'  '}
                <Text
                  style={[
                    styles.amount,
                    {
                      color: primaryColor,
                      fontFamily: 'Poppins-Regular',
                      fontWeight: '700',
                    },
                  ]}>
                  {allCarDetails.vat ? allCarDetails.vat : 0} AED
                </Text>
              </Text>
              <Text style={[styles.inputText, {fontFamily: 'Poppins-Regular'}]}>
                Total Bill:{'  '}
                <Text
                  style={[
                    styles.amount,
                    {
                      color: primaryColor,
                      fontFamily: 'Poppins-Regular',
                      fontWeight: '700',
                    },
                  ]}>
                  {buyerValue + allCarDetails.vat} AED
                </Text>
              </Text>
            </View>
            <View style={[styles.bottomRight,{width:'50%'}]}>
              <Text style={styles.inputText}>
                <Text style={[styles.amount, {fontFamily: 'Poppins-Regular'}]}>
                  Invoice Status{' '}
                  <Text
                    style={{
                      color:
                        allCarDetails.invoiceStatusID == 3 ? 'green' : 'red',
                      fontWeight: '700',
                    }}>
                    {allCarDetails.invoiceStatusTitle}
                  </Text>
                </Text>
              </Text>
              <Text style={[styles.inputText, {fontFamily: 'Poppins-Regular'}]}>
                <Text style={[styles.amount, {fontFamily: 'Poppins-Regular'}]}>
                  Payment Paid{' '}
                  <Text style={{color: 'green', fontWeight: '700'}}>
                    {allCarDetails.buyerPaymentPaid} AED
                  </Text>
                </Text>
              </Text>
              <Text style={[styles.inputText, {fontFamily: 'Poppins-Regular'}]}>
                <Text style={[styles.amount, {fontFamily: 'Poppins-Regular'}]}>
                  Payment Due{' '}
                  <Text style={{color: 'red', fontWeight: '700'}}>
                    {allCarDetails.buyerPaymentDue} AED
                  </Text>
                </Text>
              </Text>
            </View>
          </>
        )}
      </View>
    </SafeAreaView>
  );
};

export default PurchasedDetails;
