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
import React, {useState} from 'react';
import styles from './cardetailscard.js';

// Slider Imports
import Swiper from 'react-native-swiper';
import {ImageViewer} from 'react-native-image-zoom-viewer';

import {useNavigation} from '@react-navigation/native';
import {IMAGES_URL} from '../../constant/Constant.js';
// Icons
import Flag from '../../assets/svg/Flag.jsx';
import Year from '../../assets/svg/Year.jsx';
import Mileage from '../../assets/svg/Mileage.jsx';
import Car from '../../assets/svg/Car.jsx';
import Petrol from '../../assets/svg/Petrol.jsx';
import Transmission from '../../assets/svg/Transmission.jsx';
import Door from '../../assets/svg/Door.jsx';
import Key from '../../assets/svg/Key.jsx';
import PersonIcon from 'react-native-vector-icons/FontAwesome6.js';
import OriginalPaint from 'react-native-vector-icons/Foundation.js';
import BookMark from 'react-native-vector-icons/AntDesign.js';
import {primaryColor} from '../../utils/color.js';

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

const CarDetailsCard = ({
  flagCode,
  vin,
  carMillage,
  year,
  carColor,
  fuelType,
  bodyType,
  transmissionType,
  serviceHistory,
  regionalSpecs,
  previousOwners,
  accidentalHistory,
  vehicalDescription,
  carTitle,
  demand,
  notes,
  highestOffer,
  CarImages,
  customerDemand,
  metallic,
  carLookStatus,
  statusID,
  listCarFeatures,
  commission
}) => {
 

  const navigation = useNavigation();

  const [modalVisible, setModalVisible] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  const openModal = index => {
    setActiveIndex(index);
    setModalVisible(true);
  };

  return (
    <>
      <View style={styles.sliderCard}>
        <View style={styles.slider}>
          {/* <View style={styles.container}> */}
          <Swiper
            // showsButtons
            loop={false}
            autoplay={false}
            // showsPagination={true}
            // autoplayTimeout={3.5}
            // pagingEnabled={true}
            dot={<View style={{display: 'none'}} />}
            activeDot={<View style={{display: 'none'}} />}
            nextButton={<Text style={{color: 'brown', fontSize: 50}}>›</Text>}
            prevButton={<Text style={{color: 'brown', fontSize: 50}}>‹</Text>}
            onIndexChanged={index => setActiveIndex(index)}>
            {CarImages.map((imageUri, index) => (
              <TouchableOpacity
                key={index}
                onPress={() => openModal(index)}
                style={styles.slide}>
                <Image
                  source={{uri: `${IMAGES_URL}/${imageUri?.carImage}`}}
                  style={styles.image}
                />
                <Text
                  style={[styles.newMessage, {fontFamily: 'Poppins-Medium'}]}>
                  {statusID == 8
                    ? 'Invoice Paid'
                    : statusID == 9
                    ? 'Delivered'
                    : statusID == 5
                    ? 'Revised Bid'
                    : statusID == 4
                    ? 'Counter'
                    : statusID == 3
                    ? 'Waiting Approval'
                    : carLookStatus}
                </Text>
                <Text style={styles.newMessage1}>
                  {index + 1}/{CarImages.length}
                </Text>
              </TouchableOpacity>
            ))}
          </Swiper>

          <Modal
            visible={modalVisible}
            transparent={true}
            onRequestClose={() => setModalVisible(false)}>
            <ImageViewer
              imageUrls={CarImages.map(uri => ({
                url: `${IMAGES_URL}/${uri.carImage}`,
              }))}
              index={activeIndex}
              onSwipeDown={() => setModalVisible(false)}
              enableSwipeDown
            />
          </Modal>
          {/* </View> */}
        </View>
        <View style={styles.flagArea}>
          <View style={styles.flagAreaLeft}>
            <Flag />
            <Text
              style={[
                styles.textBlack,
                {fontSize: normalizeFontSize(9), fontFamily: 'Poppins-Medium'},
              ]}>
              {flagCode ? flagCode : ''}
            </Text>
          </View>

          <Text
            style={[
              styles.flagAreaRight,
              styles.textBlack,
              {fontSize: normalizeFontSize(10), fontFamily: 'Poppins-Medium'},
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
          <Text style={[styles.carTitle, {fontFamily: 'Poppins-Medium'}]}>
            {carTitle}
          </Text>
        </View>
        {statusID == 2 || statusID == 3 || statusID == 10 ? (
          <View style={[styles.carTitleWrapper, {marginTop: 0}]}>
            <Text style={[styles.carTitle, {fontFamily: 'Poppins-Medium'}]}>
              Remarks: <Text style={{color: primaryColor}}>{notes}</Text>
            </Text>
          </View>
        ) : null}

        <View style={[styles.carTitleWrapper1]}>
          <Text style={[styles.carTitle, {fontFamily: 'Poppins-Medium'}]}>
            Specification
          </Text>
        </View>

        <View style={styles.specificationArea}>
          <View style={styles.specificationLeft}>
            <Text style={[styles.textGray, {fontFamily: 'Poppins-Medium'}]}>
              Year
            </Text>
            <Text style={[styles.textBlack, {fontFamily: 'Poppins-Medium'}]}>
              <Year /> {year}
            </Text>
          </View>

          <View style={styles.specificationRight}>
            <Text style={[styles.textGray, {fontFamily: 'Poppins-Medium'}]}>
              Mileage
            </Text>
            <Text style={[styles.textBlack, {fontFamily: 'Poppins-Medium'}]}>
              <Mileage /> {carMillage}
            </Text>
          </View>
        </View>

        <View style={styles.specificationArea}>
          <View style={styles.specificationLeft}>
            <Text style={[styles.textGray, {fontFamily: 'Poppins-Medium'}]}>
              Body Type
            </Text>
            <Text style={[styles.textBlack, {fontFamily: 'Poppins-Medium'}]}>
              <Car /> {bodyType ? bodyType : ''}
            </Text>
          </View>

          <View style={styles.specificationRight}>
            <Text style={[styles.textGray, {fontFamily: 'Poppins-Medium'}]}>
              Color
            </Text>
            <Text style={[styles.textBlack, {fontFamily: 'Poppins-Medium'}]}>
              <View
                style={{
                  width: 10,
                  height: 10,
                  borderRadius: 10,
                  backgroundColor: carColor ? carColor : 'black',
                }}></View>{' '}
              {carColor}
            </Text>
          </View>
        </View>

        <View style={styles.specificationArea}>
          <View style={styles.specificationLeft}>
            <Text style={[styles.textGray, {fontFamily: 'Poppins-Medium'}]}>
              Fuel Type
            </Text>
            <Text style={[styles.textBlack, {fontFamily: 'Poppins-Medium'}]}>
              <Petrol /> {fuelType}
            </Text>
          </View>

          <View style={styles.specificationRight}>
            <Text style={[styles.textGray, {fontFamily: 'Poppins-Medium'}]}>
              Transmission
            </Text>
            <Text style={[styles.textBlack, {fontFamily: 'Poppins-Medium'}]}>
              <Transmission /> {transmissionType}
            </Text>
          </View>
        </View>

        <View style={styles.specificationArea}>
          <View style={styles.specificationLeft}>
            <Text style={[styles.textGray, {fontFamily: 'Poppins-Medium'}]}>
              Accident History
            </Text>
            <Text style={[styles.textBlack, {fontFamily: 'Poppins-Medium'}]}>
              <OriginalPaint name="paint-bucket" size={14} />{' '}
              {accidentalHistory}
            </Text>
          </View>

          <View style={styles.specificationRight}>
            <Text style={[styles.textGray, {fontFamily: 'Poppins-Medium'}]}>
              Regional Specs
            </Text>
            <Text style={[styles.textBlack, {fontFamily: 'Poppins-Medium'}]}>
              <Key /> {regionalSpecs}
            </Text>
          </View>
        </View>

        <View style={styles.specificationArea}>
          <View style={styles.specificationLeft}>
            <Text style={[styles.textGray, {fontFamily: 'Poppins-Medium'}]}>
              Metallic
            </Text>
            <Text style={[styles.textBlack, {fontFamily: 'Poppins-Medium'}]}>
              <Door /> {metallic ? 'Yes' : 'No'}
            </Text>
          </View>

          <View style={styles.specificationRight}>
            <Text style={[styles.textGray, {fontFamily: 'Poppins-Medium'}]}>
              Previous Owner
            </Text>
            <Text style={[styles.textBlack, {fontFamily: 'Poppins-Medium'}]}>
              <PersonIcon name="person-dress" size={14} /> {previousOwners}
            </Text>
          </View>
        </View>

        <View style={{width: '94%', marginLeft: '3%', marginTop: 10}}>
          <Text
            style={[
              styles.textGray,
              {
                fontFamily: 'Poppins-Medium',
                fontSize: normalizeFontSize(12),
                color: 'black',
              },
            ]}>
            Vehicle Description
          </Text>
          <Text style={[styles.textBlack, {fontFamily: 'Poppins-Medium'}]}>
            {vehicalDescription}
          </Text>
        </View>

        <View style={styles.horizontalLine}></View>

        <View style={[styles.carTitleWrapper1]}>
          <Text style={[styles.carTitle, {fontFamily: 'Poppins-Medium'}]}>
            Service History
          </Text>
        </View>

        <View style={styles.specificationArea}>
          <View style={styles.specificationLeft}>
            <Text
              style={[
                styles.textGray,
                {fontFamily: 'Poppins-Medium', fontSize: normalizeFontSize(10)},
              ]}>
              <BookMark
                name="book"
                size={normalizeFontSize(12)}
                color="black"
              />{' '}
              {serviceHistory}
            </Text>
          </View>

          <View style={styles.specificationRight}>
            <Text
              style={[styles.textBlack, {fontFamily: 'Poppins-Medium'}]}></Text>
          </View>
        </View>
       

        <View style={styles.horizontalLine}></View>

        <View style={[styles.carTitleWrapper1]}>
          <Text style={[styles.carTitle, {fontFamily: 'Poppins-Medium'}]}>
            Features
          </Text>
        </View>

        <View style={styles1.listItem}>
          {listCarFeatures &&
            listCarFeatures.map((feature, index) => (
              <View style={styles1.itemParent} key={index}>
                <Text style={styles1.bulletPoint}>•</Text>
                <Text
                  style={[styles1.itemText, {fontFamily: 'Poppins-Medium'}]}>
                  {feature.carFeature}
                </Text>
              </View>
            ))}
        </View>

        <View style={styles.horizontalLine}></View>
      </View>
    </>
  );
};

const styles1 = StyleSheet.create({
  header: {
    fontWeight: 'bold',
    fontSize: 18,
    marginBottom: 8,
  },
  listItem: {
    width: '94%',
    marginLeft: '3%',
    padding: 2,
    marginTop: 2,
    marginBottom: 100,
  },
  itemParent: {
    display: 'flex',
    justifyContent: 'space-between',
    flexDirection: 'row',
    alignItems: 'center',
  },
  bulletPoint: {
    fontSize: 18,
    color: 'black',

    // backgroundColor:'orange'
  },
  itemText: {
    flex: 1,
    fontSize: normalizeFontSize(9),
    color: 'black',
    marginLeft: 5,
    // backgroundColor:'green'
  },
});
export default CarDetailsCard;
