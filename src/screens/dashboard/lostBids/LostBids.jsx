import {
  SafeAreaView,
  View,
  Text,
  TouchableOpacity,
  Dimensions,
  FlatList,
  BackHandler
} from 'react-native';

import React, {useState} from 'react';
import AppHeader from '../appheader/AppHeader.jsx';
import styles from './lostbids.js';
import {useNavigation} from '@react-navigation/native';
// Icons
import FilterIcon from '../../../assets/svg/FilterIcon.jsx';
import BackArrow from '../../../assets/svg/BackArrow.jsx';
import StaticCard from '../../../components/common/StaticCard.jsx';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {useFocusEffect} from '@react-navigation/native';
import {getAllRejectedDealerBids} from '../../../api/CarEvaluation.jsx';
import LoadingIndicator from '../../../components/common/LoadingIndicator.jsx';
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
  if(deviceWidth >= 768){
  return Math.round(size * scale * 1);
  }else{
    return Math.round(size * scale);
  }
};
const LostBids = () => {
  const navigation = useNavigation();
  const [buyer_id,setBuyerID] = useState(0);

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

  const [isLoading, setIsLoading] = useState(false);
  const [allCars, setAllCars] = useState([]);
  const getAllCarData = async () => {
    const buyer_id = await AsyncStorage.getItem('buyerID');
    const JWTToken = await AsyncStorage.getItem('JWTToken');
    setBuyerID(buyer_id);
    setIsLoading(true);
    const {data} = await getAllRejectedDealerBids({buyer_id,JWTToken});

    if (data) {
      setAllCars(data);
    } else {
      console.log('API data is not getting');
    }
    setIsLoading(false);
  };
  

  useFocusEffect(
    React.useCallback(() => {
      getAllCarData();


       // Add the back button handler
       const onBackPress = () => {
        handleGoBack();
        return true; // Prevent default behavior
      };

      BackHandler.addEventListener('hardwareBackPress', onBackPress);

      return () => {
        BackHandler.removeEventListener('hardwareBackPress', onBackPress);
      };

    }, []),
  );

  return (
    <SafeAreaView style={{flex:0.9,marginBottom:50}}>
      <AppHeader compName="lostbids"/>
      <View style={styles.searchArea}>
      <TouchableOpacity onPress={handleGoBack} style={styles.backContainer}>
            <View style={styles.backWrapper}>
              <ArrowBack name="arrow-back" size={normalizeFontSize(25)} color={primaryColor} />
            </View>
          </TouchableOpacity>
        <View>
          <Text style={styles.liveCarText}>Lost Bids</Text>
        </View>
        {/* Filter Area */}
        <TouchableOpacity>
          <View style={styles.filter}>
        
          </View>
        </TouchableOpacity>
      </View>

      <View style={styles.sliderContainer}>
        <LoadingIndicator visible={isLoading} />
        {!isLoading && (
          // <View style={styles.sliderContainer}>
          <FlatList
            data={allCars}
            keyExtractor={(item, index) => index.toString()}
            renderItem={({item}) => (
              <StaticCard
               
                flagCode={item.carRegistrationNo}
                vin={item.carChassisNumber}
                makeName={item.makeName}
                modelName={item.modelName}
                trimName={item.trimName}
                mileage={item.carMillage}
                year={item.year}
                carTitle={`${item.makeName} ${item.trimName} ${item.modelName}`}
                demand={item.customerDemand}
                highestOffer={item.highestValue}
                date={item.dateEntered}
                notes={item.notes}
                statusTitle={item.statusTitle}
                buyerValue={item.buyerValue}
                routeName="lostbids"
                carDetailID={item.carDetailID}
                listCarImages={item.listCarImages}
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
                carLookStatus="Lost Bid"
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
                  No Lost bids available
                </Text>
              </View>
            )}
          />
          // </View>
        )}
      </View>
    </SafeAreaView>
  );
};

export default LostBids;
