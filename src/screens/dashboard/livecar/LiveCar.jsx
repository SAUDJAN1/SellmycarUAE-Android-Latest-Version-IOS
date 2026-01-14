import {
  SafeAreaView,
  View,
  Text,
  TouchableOpacity,
  Dimensions,
  FlatList,
} from 'react-native';

import React, {useState} from 'react';
import AppHeader from '../appheader/AppHeader';
import styles from './livecar.js';
import {useNavigation} from '@react-navigation/native';
import {useFocusEffect} from '@react-navigation/native';
// Icons
import AsyncStorage from '@react-native-async-storage/async-storage';
import BackArrow from '../../../assets/svg/BackArrow.jsx';
import SliderCard from '../../../components/common/SliderCard.jsx';
import LoadingIndicator from '../../../components/common/LoadingIndicator.jsx';
import {getCarForEvaluations} from '../../../api/CarEvaluation.jsx';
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
const LiveCar = () => {
  const navigation = useNavigation();
  const [isLoading, setIsLoading] = useState(false);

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

  // All Cars for Evaulations
  const [allCars, setAllCars] = useState([]);
  const [buyer_id, setBuyerID] = useState(0);
  const getAllCarData = async () => {
    setIsLoading(true);

    try {
      // Retrieve JWT token
      const JWTToken = await AsyncStorage.getItem('JWTToken');

      if (!JWTToken) {
        throw new Error('JWT token not found');
      }

      // Retrieve buyer ID
      const buyer_id = await AsyncStorage.getItem('buyerID');

      if (!buyer_id) {
        throw new Error('Buyer ID not found');
      }

      setBuyerID(buyer_id);

      // Fetch car data
      const {data} = await getCarForEvaluations({buyer_id, JWTToken});

      // Set state with fetched data
      setAllCars(data);
    } catch (error) {
      // Log the error and handle accordingly
      console.error('Error fetching car data:', error);
    } finally {
      // Always reset loading state
      setIsLoading(false);
    }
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


  return (
    <>
      <SafeAreaView style={{flex: 1}}>
        <AppHeader compName="Live Cars" />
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
          <View>
            <Text style={styles.liveCarText}>Live Cars</Text>
          </View>
          {/* Filter Area */}
          <TouchableOpacity onPress={() => navigation.navigate('FilterScreen')}>
            <View style={styles.filter}>
              <View style={styles.filterData}>
                <Text style={styles.filterText}></Text>

                {/* <FilterIcon /> */}
              </View>
            </View>
          </TouchableOpacity>
        </View>

        <LoadingIndicator visible={isLoading} />
        {!isLoading && (
          <FlatList
            data={allCars.slice().sort((a, b) => b.evaluateID - a.evaluateID)}
            keyExtractor={(item, index) => index.toString()}
            renderItem={({item}) => (
              <SliderCard
                flagCode={item.carRegistrationNo}
                vin={item.carChassisNumber}
                makeName={item.makeName}
                modelName={item.modelName}
                trimName={item.trimName}
                carMillage={item.carMillage}
                year={item.year}
                customerDemand={item.customerDemand}
                highestOffer={item.highestValue}
                routeName="Live Cars"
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
                carLookStatus="New"
                statusID={item.statusID}
                notes={item.notes}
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
                  No Car Available
                </Text>
              </View>
            )}
          />
        )}
      </SafeAreaView>
    </>
  );
};

export default LiveCar;
