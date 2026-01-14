import {
  SafeAreaView,
  View,
  Text,
  TextInput,
  Image,
  TouchableOpacity,
  ScrollView,
  Dimensions,
  FlatList,
  Modal
} from 'react-native';

import React, {useState} from 'react';
import LoadingIndicator from '../../../components/common/LoadingIndicator.jsx';
import AppHeader from '../appheader/AppHeader.jsx';
import styles from './purchased.js';
import {useNavigation} from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {useFocusEffect} from '@react-navigation/native';
import FilterIcon from '../../../assets/svg/FilterIcon.jsx';
import BackArrow from '../../../assets/svg/BackArrow.jsx';

import PurchasedCard from '../../../components/common/PurchasedCard.jsx';
import {getAllPurchasesByDealer} from '../../../api/CarEvaluation.jsx';
import ArrowBack from 'react-native-vector-icons/Ionicons.js';
import {primaryColor} from '../../../utils/color.js';
import SortIcon from '../../../assets/svg/SortIcon.jsx';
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
const Purchased = () => {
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
  
  const [isLoading, setIsLoading] = useState(false);
  const [allCars, setAllCars] = useState([]);
  const [buyer_id, setBuyerID] = useState(0);


  // Sorting
  const [orderBy, setOrderBy] = useState('Date-Recent First');
   const [sortBy, setSortBy] = useState('D');
   const [PageNumber, setPageNumber] = useState(1);
   const [RowsPerPage, setRowsPerPage] = useState(2000);
  const [modalVisible1, setModalVisible1] = useState(false);
  const [options, setOptions] = useState([
    'Date-Recent First',
    'Date-Oldest First',
    'Lowest Price',
    'Highest Price',
    'Latest First',
    'Oldest First',
  ]);
 
   const handleSelectOption = (option, index) => {
  
    if (option == 'Date-Recent First') {
      setOrderBy('date');
      setSortBy('D');
      getAllCarData();
    }else if (option == 'Date-Oldest First') {
      setOrderBy('date');
      setSortBy('A');
      getAllCarData();
    } else if (option == 'Lowest Price') {
      setOrderBy('price');
      setSortBy('A');
      getAllCarData();
    } else if (option == 'Highest Price') {
      setOrderBy('price');
      setSortBy('D');
      getAllCarData();
    } else if (option == 'Latest First') {
      setOrderBy('year');
      setSortBy('A');
      getAllCarData();
    } else if (option == 'Oldest First') {
      setOrderBy('year');
      setSortBy('D');
      getAllCarData();
    }

    setModalVisible1(false);
    // getAllCarData(); 
  };
  // End of Sorting
  const getAllCarData = async () => {
    const JWTToken = await AsyncStorage.getItem('JWTToken');
    const buyer_id = await AsyncStorage.getItem('buyerID');
    setBuyerID(buyer_id);
    setIsLoading(true);
    const statusAPI = '7,8,9';
    const {data} = await getAllPurchasesByDealer(
      buyer_id,
      statusAPI,
      orderBy,
      sortBy,
      PageNumber,
      RowsPerPage,
      JWTToken);
    if (data) {
      setAllCars(data);
    
    } else {
      console.log('API data is not getting');
    }
    setIsLoading(false);
  };
  // Load data initially and after one minute when the screen is focused

  useFocusEffect(
    React.useCallback(() => {
      getAllCarData();
    }, [orderBy,sortBy,RowsPerPage]),
  );
  return (
    <SafeAreaView style={{flex: 0.9, marginBottom: 50}}>
      <AppHeader compName="Purchased" />
      {/* <ScrollView> */}
      <View style={styles.searchArea}>
        <TouchableOpacity onPress={handleGoBack} style={styles.backContainer}>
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
        <View>
          <Text style={styles.liveCarText}>Purchases</Text>
        </View>

        {/* Filter Area */}
        <TouchableOpacity>
          <View style={styles.filter}>
            <View style={styles.filterData}>
              <TouchableOpacity
                onPress={() => setModalVisible1(true)}
                style={{
                  
                }}>
                <View style={styles.icon1}>
                  <SortIcon />
                </View>
              </TouchableOpacity>
            </View>
          </View>
        </TouchableOpacity>
      </View>
       {/* Sort Modal */}

       <Modal
          animationType="fade"
          transparent={true}
          visible={modalVisible1}
          onRequestClose={() => setModalVisible1(false)}>
          <TouchableOpacity
            style={styles.modalOverlay1}
            activeOpacity={1}
            onPress={() => setModalVisible1(false)}>
            <View style={styles.modalContent}>
              {options.map((option, index) => (
                <TouchableOpacity
                  key={index}
                  style={styles.option}
                  onPress={() => handleSelectOption(option,index)}>
                  <Text
                    style={{color: '#fff', fontSize: normalizeFontSize(12),backgroundColor:'#00732F',padding:normalizeFontSize(8),borderRadius:normalizeFontSize(3)}}>
                    {option}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </TouchableOpacity>
        </Modal>

        {/* End of Sort modal */}

      <View style={styles.cardContainer}>
        <LoadingIndicator visible={isLoading} />
        {!isLoading && (
          <FlatList
            data={allCars}
            keyExtractor={(item, index) => index.toString()}
            renderItem={({item}) => (
              <PurchasedCard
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
                routeName="Purchased"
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
                carLookStatus="Payment Due"
                statusID={item.statusID}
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
                  No Purchases Available
                </Text>
              </View>
            )}
          />
        )}
      </View>

      {/* </ScrollView> */}
    </SafeAreaView>
  );
};

export default Purchased;
