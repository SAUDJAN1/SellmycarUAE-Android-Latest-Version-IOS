import {
    Modal,
    Image,
    TouchableOpacity,
    StyleSheet,
    View,
    Dimensions,
    Text,
    Button,
  } from 'react-native';
  import React, {useEffect, useState, useMemo} from 'react';
  import styles from './slidercard.js';
  
  // Slider Imports
  import Swiper from 'react-native-swiper';
  import {ImageViewer} from 'react-native-image-zoom-viewer';
  
  import {useNavigation} from '@react-navigation/native';
  
  // Icons
  import Flag from '../../assets/svg/Flag.jsx';
  import {IMAGES_URL} from '../../constant/Constant.js';
  import Timer from '../../utils/Timer.jsx';
  
  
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
  
  const SliderCard = React.memo(
    ({
      flagCode,
      vin,
      makeName,
      modelName,
      trimName,
      year,
      customerDemand,
      highestOffer,
      routeName,
      carDetailID,
      CarImages,
      timeleft,
      evaluationTime,
      evaluateID,
      buyerID,
      carMillage,
      carColor,
      metallic,
      fuelType,
      bodyType,
      transmissionType,
      regionalSpecs,
      previousOwners,
      serviceHistory,
      accidentalHistory,
      vehicalDescription,
      carLookStatus,
      buyerValue,
      statusID,
      notes,
      commission
    }) => {
      const navigation = useNavigation();
  
      const [modalVisible, setModalVisible] = useState(false);
      const [activeIndex, setActiveIndex] = useState(0);
  
      const openModal = index => {
        setActiveIndex(index);
        setModalVisible(true);
      };
  
      const [timeLeft, setTimeLeft] = useState(timeleft); // Example time left in seconds
  
      const handleTimeChange = newTime => {
        setTimeLeft(newTime);
      };
  
      const memoizedSwiper = useMemo(
        () => (
          <Swiper
            loop={true}
            autoplay={true}
            autoplayTimeout={5}
            dot={
              <View
                style={{
                  backgroundColor: '#fff',
                  width: 5,
                  height: 5,
                  borderRadius: 4,
                  marginLeft: 3,
                  marginRight: 3,
                  marginTop: 3,
                  marginBottom: -20,
                }}
              />
            }
            activeDot={
              <View
                style={{
                  backgroundColor: 'green',
                  width: 5,
                  height: 5,
                  borderRadius: 4,
                  marginLeft: 3,
                  marginRight: 3,
                  marginTop: 3,
                  marginBottom: -20,
                }}
              />
            }
            nextButton={<Text style={{color: 'brown', fontSize: 50}}>›</Text>}
            prevButton={<Text style={{color: 'brown', fontSize: 50}}>‹</Text>}>
            {CarImages.map((imageUri, index) => (
              <TouchableOpacity
                key={index}
                onPress={() =>
                  navigation.navigate('biddetails', {
                    extraParam: routeName,
                    evaluateID: evaluateID,
                    buyerID,
                    CarImages: CarImages,
                    year: year,
                    carMillage: carMillage,
                    carColor: carColor,
                    fuelType: fuelType,
                    bodyType,
                    transmissionType: transmissionType,
                    serviceHistory: serviceHistory,
                    accidentalHistory: accidentalHistory,
                    vehicalDescription: vehicalDescription,
                    makeName,
                    modelName,
                    trimName,
                    regionalSpecs: regionalSpecs,
                    previousOwners,
                    flagCode,
                    vin,
                    metallic,
                    customerDemand,
                    highestOffer,
                    buyerValue,
                    statusID,
                    notes,
                    carLookStatus,
                    commission
                  })
                }
                style={styles.slide}>
                <Image
                  source={{uri: `${IMAGES_URL}/${imageUri?.carImage}`}}
                  style={styles.image}
                />
                <Text style={styles.newMessage}>
                  {statusID === 3
                    ? 'Waiting Approval'
                    : statusID == 5
                    ? 'Revised Bid'
                    : statusID == 4
                    ? 'Counter'
                    : carLookStatus}
                </Text>
              </TouchableOpacity>
            ))}
          </Swiper>
        ),
        [CarImages],
      );
  
      return (
        <>
          <View style={styles.sliderCard}>
          <TouchableOpacity
                
                onPress={() =>
                  navigation.navigate('biddetails', {
                    extraParam: routeName,
                    evaluateID: evaluateID,
                    buyerID,
                    CarImages: CarImages,
                    year: year,
                    carMillage: carMillage,
                    carColor: carColor,
                    fuelType: fuelType,
                    bodyType,
                    transmissionType: transmissionType,
                    serviceHistory: serviceHistory,
                    accidentalHistory: accidentalHistory,
                    vehicalDescription: vehicalDescription,
                    makeName,
                    modelName,
                    trimName,
                    regionalSpecs: regionalSpecs,
                    previousOwners,
                    flagCode,
                    vin,
                    metallic,
                    customerDemand,
                    highestOffer,
                    buyerValue,
                    statusID,
                    notes,
                    carLookStatus,
                    commission
                  })
                }
                >
            <View style={styles.slider}>
              {/* <View style={styles.container}> */}
              {memoizedSwiper}
            </View>
            <View style={styles.flagArea}>
              <View style={styles.flagAreaLeft}>
                <Flag />
                <Text style={[styles.textBlack, {fontSize: normalizeFontSize(9)}]}>
                  {flagCode ? flagCode : '8888888'}
                </Text>
              </View>
  
              <Text
                style={[
                  styles.flagAreaRight,
                  styles.textBlack,
                  {fontSize: normalizeFontSize(9), fontFamily: 'Poppins-Regular'},
                ]}>
                {vin ? (
                  <Text>
                    {' '}
                    <View
                      style={{
                        width: 5,
                        height: 5,
                        backgroundColor: 'black',
                        borderRadius: 20,
                      }}></View>{' '}
                    VIN: {vin}{' '}
                    <View
                      style={{
                        width: 5,
                        height: 5,
                        backgroundColor: 'black',
                        borderRadius: 20,
                      }}></View>{' '}
                  </Text>
                ) : (
                  ''
                )}
              </Text>
            </View>
  
            <View style={[styles.carTitleWrapper]}>
              <Text style={[styles.carTitle, {fontFamily: 'Poppins-Regular'}]}>
                {makeName} {trimName} {modelName}
              </Text>
            </View>
  
            <View style={styles.mileageArea}>
              <Text
                style={[
                  styles.textGray,
                  {fontSize: normalizeFontSize(9), fontFamily: 'Poppins-Regular'},
                ]}>
                Mileage:{' '}
                <Text
                  style={[
                    styles.textBlack,
                    {fontWeight: '700', fontFamily: 'Poppins-Regular'},
                  ]}>
                  {carMillage}
                </Text>
              </Text>
              <Text
                style={[
                  styles.textBlack,
                  {fontSize: normalizeFontSize(9), fontFamily: 'Poppins-Regular'},
                ]}>
                Year:{' '}
                <Text
                  style={[
                    styles.textBlack,
                    {fontWeight: '700', fontFamily: 'Poppins-Regular'},
                  ]}>
                  {year}
                </Text>
              </Text>
            </View>
            </TouchableOpacity>
  
            <View style={styles.horizontalLine}></View>
  
            <View style={styles.remainingArea}>
              <View>
                <Text
                  style={[
                    styles.textGray,
                    {
                      fontSize: normalizeFontSize(9),
                      textAlign: 'center',
                      letterSpacing: 0.5,
                      fontFamily: 'Poppins-Regular',
                    },
                  ]}>
                  Time Remaining
                </Text>
                <View style={styles.timeWrapper}>
                  <Timer evaluationTime={evaluationTime} timeLeft={timeLeft} />
                </View>
              </View>
  
              <View style={styles.makeOfferWrapper}>
                <Text
                  style={[
                    styles.textGray,
                    {fontSize: normalizeFontSize(9), fontFamily: 'Poppins-Regular'},
                  ]}>
                  Demand:{' '}
                  <Text
                    style={[
                      styles.textBlack,
                      {fontWeight: '700', fontFamily: 'Poppins-Regular'},
                    ]}>
                    {(customerDemand+commission).toFixed(2)} AED
                  </Text>
                </Text>
  
                {buyerValue ? (
                  <Text
                    style={[
                      styles.textGray,
                      styles.highestOffer,
                      {fontSize: normalizeFontSize(9), fontFamily: 'Poppins-Regular'},
                    ]}>
                    Your Offer:{' '}
                    <Text
                      style={[
                        styles.textBrown,
                        {fontWeight: '700', fontFamily: 'Poppins-Regular'},
                      ]}>
                      {buyerValue.toFixed(2)} AED
                    </Text>
                  </Text>
                ) : statusID == 1 ? (
                  <Text
                    style={[
                      styles.textGray,
                      styles.highestOffer,
                      {fontSize: normalizeFontSize(9), fontFamily: 'Poppins-Regular'},
                    ]}>
                    Highest Offer:{' '}
                    <Text
                      style={[
                        styles.textBlack,
                        {fontWeight: '700', fontFamily: 'Poppins-Regular'},
                      ]}>
                      {highestOffer.toFixed(2)} AED
                    </Text>
                  </Text>
                ) : null}
              </View>
            </View>
          </View>
        </>
      );
    },
  );
  
  export default SliderCard;
  