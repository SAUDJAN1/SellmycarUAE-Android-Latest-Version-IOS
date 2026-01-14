import React, {useState, useEffect, useRef} from 'react';
import {
  SafeAreaView,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  Dimensions,
} from 'react-native';
import AppHeader from '../appheader/AppHeader.jsx';
import styles from './search.js';

import SliderCard from '../../../components/common/SliderCard.jsx';
import AsyncStorage from '@react-native-async-storage/async-storage';
// Icons
import SearchInputIcon from '../../../assets/svg/SearchInputIcon.jsx';
import FilterIcon from '../../../assets/svg/FilterIcon.jsx';
import LoadingIndicator from '../../../components/common/LoadingIndicator.jsx';
import {useNavigation} from '@react-navigation/native';
import {useFocusEffect} from '@react-navigation/native';
import {getCarForEvaluations} from '../../../api/CarEvaluation.jsx';

const screenHeight = Dimensions.get('window').height;
const Search = () => {
  const navigation = useNavigation();
  const [visible, setVisible] = useState(false);

  const [activeButton, setActiveButton] = useState(null);

  const [isLoading, setIsLoading] = useState(false);

  const buttons = ['All', 'New', 'Ending Soon', 'Counter Offers'];

  // ==========All Cars for Evaulations===============
  const [allCars, setAllCars] = useState([]);
  const [allOldData, setAllOldData] = useState([]);
  const getAllCarFun = async () => {
    setIsLoading(true);
    const buyer_id = await AsyncStorage.getItem('buyerID');

    const {statusCode, data} = await getCarForEvaluations({buyer_id});
    setAllCars(data);
    setAllOldData(data);
    setIsLoading(false);
  };
  useFocusEffect(
    React.useCallback(() => {
      getAllCarFun();

      const intervalId = setInterval(() => {
        getAllCarFun();
      }, 60000); // Call getAllCarFun every 1 minute

      return () => {
        clearInterval(intervalId); // Cleanup function to clear the interval
      };
    }, []),
  );

  // ==========End of All Cars for Evaulations===============

  // =============Search Filter=================
  const [search, setSearch] = useState('');
  const onSearch = text => {
    if (text == '') {
      setAllCars(allOldData);
    } else {
      let searchCars = allOldData.filter(car => {
        return (
          car.makeName.toLowerCase().indexOf(text.toLowerCase()) > -1 ||
          car.trimName.toLowerCase().indexOf(text.toLowerCase()) > -1 ||
          car.modelName.toLowerCase().indexOf(text.toLowerCase()) > -1
        );
      });

      setAllCars(searchCars);
    }
  };
  // ==============End Search Filter==================

  return (
    <>
      <SafeAreaView style={{flex: 1}}>
        <AppHeader />

        {/* Search Area */}
        <View style={styles.searchArea}>
          <View style={{backgroundColor: '#D9D9D900'}}>
            <View style={[styles.inputContainer]}>
              <View style={styles.icon}>
                <SearchInputIcon />
              </View>

              <TextInput
                style={styles.input}
                placeholder="Type here to search"
                value={search}
                onChangeText={text => {
                  setSearch(text);
                  onSearch(text);
                }}
                placeholderTextColor="gray"
                // keyboardType="visible-password"
              />
            </View>
          </View>
          {/* Filter Area */}
          <TouchableOpacity onPress={() => navigation.navigate('FilterScreen')}>
            <View style={styles.filter}>
              <View style={styles.filterData}>
                <Text style={styles.filterText}>Filter</Text>
                <FilterIcon />
              </View>
            </View>
          </TouchableOpacity>
        </View>

        {/* Filter buttons */}
        <View style={styles.filterButtonsContainer}>
          <View style={styles.buttons}>
            {buttons.map((button, index) => (
              <TouchableOpacity
                key={index}
                onPress={() => setActiveButton(button)}>
                <Text
                  style={
                    activeButton === button
                      ? [
                          styles.btn,
                          styles.activeBtn,
                          {fontFamily: 'Poppins-Regular'},
                        ]
                      : [styles.btn, {fontFamily: 'Poppins-Regular'}]
                  }>
                  {button}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <LoadingIndicator visible={isLoading} />
        {!isLoading && (
          // <View style={styles.sliderContainer}>
          <FlatList
            data={allCars}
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
                time="03:18:44"
                customerDemand={item.customerDemand}
                highestOffer="720"
                routeName="Search"
                carDetailID={item.carDetailID}
                CarImages={item.listCarImages}
                timeleft={item.timeleft}
                evaluationTime={item.evaluationTime}
                evaluateID={item.evaluateID}
                buyerID={item.buyerID}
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
                <Text style={{fontSize: 12, color: 'black'}}>
                  No Car Available
                </Text>
              </View>
            )}
          />
          // </View>
        )}
      </SafeAreaView>
    </>
  );
};

export default Search;
