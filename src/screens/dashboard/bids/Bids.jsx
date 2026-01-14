import {
  SafeAreaView,
  View,
  Text,
  TouchableOpacity,
  FlatList,
  Dimensions,
} from 'react-native';

import React, {useState} from 'react';
import AppHeader from '../appheader/AppHeader';
import styles from './bids.js';
import BidCard from '../../../components/common/BidCard.jsx';
import {useNavigation} from '@react-navigation/native';
import BackArrow from '../../../assets/svg/BackArrow.jsx';
import LoadingIndicator from '../../../components/common/LoadingIndicator.jsx';
import {getAllCarsDealerBids} from '../../../api/CarEvaluation.jsx';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {useFocusEffect} from '@react-navigation/native';
import ArrowBack from 'react-native-vector-icons/Ionicons.js';
import {primaryColor} from '../../../utils/color.js';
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
  if (deviceWidth >= 768) {
    return Math.round(size * scale * 1);
  } else {
    return Math.round(size * scale);
  }
};
const Bids = () => {
  const [activeButton, setActiveButton] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const buttons = ['All', 'Ongoing', 'Counter', 'Purchased', 'Lost'];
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

  // ===================== All Bid Cars ==============================
  const [allCars, setAllCars] = useState([]);
  const [buyer_id, setBuyerID] = useState(0);

  const getAllCarData = async () => {
    const buyer_id = await AsyncStorage.getItem('buyerID');
    const JWTToken = await AsyncStorage.getItem('JWTToken');
    setBuyerID(buyer_id);
    setIsLoading(true);
    const {data} = await getAllCarsDealerBids({buyer_id, JWTToken});
    setAllCars(data);
    setIsLoading(false);
  };
  // Load data initially and after one minute when the screen is focused

  useFocusEffect(
    React.useCallback(() => {
      getAllCarData();

      const intervalId = setInterval(() => {
        getAllCarData();
      }, 60000); // 60000 milliseconds = 1 minute

      // Clear the interval on screen blur or unmount
      return () => clearInterval(intervalId);
    }, []),
  );

 

  // ===================== End of All Bid Cars ==============================

  return (
    <SafeAreaView style={{flex: 1}}>
      <AppHeader compName="Bids" />
      <View style={styles.searchArea}>
        <TouchableOpacity onPress={handleGoBack} style={styles.backContainer}>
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
        <View>
          <Text style={styles.liveCarText}>Bids</Text>
        </View>
        <View style={{marginRight: 11}}></View>
      </View>

   

      <LoadingIndicator visible={isLoading} />
      {!isLoading && (
        <FlatList
          data={allCars}
          keyExtractor={(item, index) => index.toString()}
          renderItem={({item}) => (
            <BidCard
              flagCode={item.carRegistrationNo}
              vin={item.carChassisNumber}
              makeName={item.makeName}
              modelName={item.modelName}
              trimName={item.trimName}
              carMillage={item.carMillage}
              year={item.year}
              customerDemand={item.customerDemand}
              highestOffer="720"
              routeName="Bids"
              carDetailID={item.carDetailID}
              CarImages={item.listCarImages}
              timeleft={item.timeleft}
              evaluationTime={item.evaluationTime}
              evaluateID={item.evaluateID}
              buyerID={buyer_id}
              carColor={item.carColor}
              fuelType={item.fuelType}
              bodyType={item.bodyType}
              transmissionType={item.transmissionType}
              regionalSpecs={item.regionalSpecs}
              previousOwners={item.previousOwners}
              serviceHistory={item.serviceHistory}
              accidentalHistory={item.accidentalHistory}
              vehicalDescription={item.vehicalDescription}
              metallic={item.metallic}
              carLookStatus="Bid"
              buyerValue={item.buyerValue}
              statusID={item.statusID}
              commission={item.commissionOnDemand}
            />
          )}
          ListEmptyComponent={() => (
            <View
              style={{
                flex: 1,
                justifyContent: 'center',
                alignItems: 'center',
                marginTop: screenHeight / 4,
              }}>
              <Text style={{fontSize: normalizeFontSize(12), color: 'black'}}>
                No cars available
              </Text>
            </View>
          )}
        />
      )}
    </SafeAreaView>
  );
};

export default Bids;
