import {
  SafeAreaView,
  View,
  Text,
  TextInput,
  Image,
  TouchableOpacity,
  ScrollView,
  Modal,
  FlatList,
} from 'react-native';

import React, {useState, useEffect, useRef} from 'react';
import AppHeader from '../appheader/AppHeader';
import styles from './filterScreen.js';
import {useNavigation} from '@react-navigation/native';
// Icons

import BackArrow from '../../../assets/svg/BackArrow.jsx';
import {getCarMake, getCarModel} from '../../../api/CarDetails.jsx';
import LoadingIndicator from '../../../components/common/LoadingIndicator.jsx';

const FilterScreen = () => {
  const navigation = useNavigation();

  const handleGoBack = () => {
    navigation.goBack();
  };

  // Loader State here
  const [loader, setLoader] = useState(false);

  // ================================== Make ====================================
  // Search and Filter
  const [searchTerm, setSearchTerm] = useState('');

  const [filteredMakeCar, setFilteredMakeCar] = useState(makeCar);
  const [makeCar, setMakeCars] = useState();

  const handleSearch = text => {
    if (text) {
      setSearchTerm(text);
      const filteredOptions = makeCar.filter(option =>
        option.makeName.toLowerCase().includes(text.toLowerCase()),
      );
      setFilteredMakeCar(filteredOptions);
    } else {
      setFilteredMakeCar(makeCar);
      setSearchTerm(text);
    }
  };

  // Make Filter modal visible when click on input field
  const [modalVisible, setModalVisible] = useState(false);

  // const [modelCar, setModelCars] = useState();
  const getCarMakeFun = async () => {
    setLoader(true);
    const {statusCode, data} = await getCarMake();
    setMakeCars(data);
    setFilteredMakeCar(data);
    setLoader(false);
  };

  useEffect(() => {
    getCarMakeFun();
  }, []);

  // Make Section
  const [make, setMake] = useState(0);

  // When some one click on item from the Make Model
  const handleSelectOption = option => {
    setLoader(true);
    setMake(option);
    setModalVisible(false);
    setLoader(false);
  };

  // ==================================End Make ====================================

  // ==================================Model Section ====================================
  const [modalVisibleModel, setModalVisibleModel] = useState(false);
  // Loader State here
  // Search and Filter
  const [searchTermModel, setSearchTermModel] = useState('');
  const [filteredModelCar, setFilteredModelCar] = useState(modelCar);
  const [modelCar, setModelCars] = useState();

  useEffect(() => {
    if (make !== 0) {
      getCarModelFun();
    }
  }, [make]);

  const getCarModelFun = async () => {
    const makeId = make.makeID;
    if (makeId) {
      const {statusCode, data} = await getCarModel(makeId);

      setFilteredModelCar(data);
      setModelCars(data);
    } else {
      console.log('Else make id not found');
    }
  };

  const handleSearchModel = text => {
    if (text) {
      setSearchTermModel(text);
      const filteredOptions = modelCar.filter(option =>
        option.modelName.toLowerCase().includes(text.toLowerCase()),
      );
      setFilteredModelCar(filteredOptions);
    } else {
      setFilteredModelCar(modelCar);
      setSearchTermModel(text);
    }
  };

  // Make Section
  const [model, setModel] = useState('');

  // When some one click on item from the Model Modal
  const handleSelectOptionModel = option => {
    setLoader(true);
    setModel(option);
    setModalVisibleModel(false);
    setLoader(false);
  };
  // =========================== End of Model Filter==========================

  // ================================== Trim Name ==============================
  const [modalVisibleTrim, setModalVisibleTrim] = useState(false);
  // Loader State here
  // Search and Filter
  const [searchTermTrim, setSearchTermTrim] = useState('');
  const [filteredTrimCar, setFilteredTrimCar] = useState(trimCar);
  const [trimCar, setTrimCars] = useState();

  useEffect(() => {
    if (make !== 0) {
      getCarTrimFun();
    }
  }, [make]);

  const getCarTrimFun = async () => {
    const makeId = make.makeID;
    if (makeId) {
      const {statusCode, data} = await getCarModel(makeId);

      setFilteredTrimCar(data);
      setTrimCars(data);
    } else {
      console.log('Else make id not found');
    }
  };

  const handleSearchTrim = text => {
    if (text) {
      setSearchTermTrim(text);
      const filteredOptions = trimCar.filter(option =>
        option.modelName.toLowerCase().includes(text.toLowerCase()),
      );
      setFilteredTrimCar(filteredOptions);
    } else {
      setFilteredTrimCar(trimCar);
      setSearchTermTrim(text);
    }
  };

  // Make Section
  const [trim, setTrim] = useState('');

  // When some one click on item from the Model Modal
  const handleSelectOptionTrim = option => {
    setLoader(true);
    setTrim(option);
    setModalVisibleModel(false);
    setLoader(false);
  };

  // =================================== End of Trim ================================

  return (
    <>
      <SafeAreaView>
        <ScrollView>
          <AppHeader />
          <LoadingIndicator visible={loader} />
          <View style={styles.searchArea}>
            <View style={styles.backWrapper}>
              <TouchableOpacity
                onPress={handleGoBack}
                style={styles.backContainer}>
                <BackArrow />
                <Text style={[styles.backArrow]}>Back</Text>
              </TouchableOpacity>
            </View>
            <View>
              <Text style={styles.liveCarText}>Filter Cars</Text>
            </View>
            {/* Filter Area */}

            <View style={styles.filter}></View>
          </View>

          <View style={styles.filterContainer}>
            {/* Make Section */}
            <View>
              <Text style={{fontSize: 12, color: 'black', padding: 5}}>
                Make
              </Text>
              <TouchableOpacity
                onPress={() => setModalVisible(true)}
                style={styles.inputContainer}>
                <TextInput
                  placeholder="Select Make"
                  value={make.makeName}
                  placeholderTextColor="#575757"
                  editable={false}
                  style={styles.input}
                />
                <Text style={styles.icon}>▼</Text>
              </TouchableOpacity>
              <Modal
                animationType="fade"
                transparent={true}
                visible={modalVisible}
                onRequestClose={() => setModalVisible(false)}>
                <TouchableOpacity
                  style={styles.modalOverlay}
                  activeOpacity={1}
                  onPress={() => setModalVisible(false)}>
                  <View style={styles.modalContent}>
                    <TextInput
                      style={styles.searchInput}
                      placeholder="Search..."
                      onChangeText={handleSearch}
                      value={searchTerm}
                    />

                    <FlatList
                      data={filteredMakeCar}
                      keyExtractor={(item, index) => index.toString()}
                      renderItem={({item}) => (
                        <TouchableOpacity
                          style={styles.option}
                          onPress={() => handleSelectOption(item)}>
                          <Text style={{color: 'black'}}>{item.makeName}</Text>
                        </TouchableOpacity>
                      )}
                    />
                  </View>
                </TouchableOpacity>
              </Modal>
            </View>
            {/* End of Make */}

            {/* Model Section */}
            <View>
              <Text style={{fontSize: 12, color: 'black', padding: 5}}>
                Model
              </Text>
              <TouchableOpacity
                onPress={() => setModalVisibleModel(true)}
                style={styles.inputContainer}>
                <TextInput
                  placeholder="Select Model"
                  value={model.modelName}
                  placeholderTextColor="#575757"
                  editable={false}
                  style={styles.input}
                />
                <Text style={styles.icon}>▼</Text>
              </TouchableOpacity>
              <Modal
                animationType="fade"
                transparent={true}
                visible={modalVisibleModel}
                onRequestClose={() => setModalVisibleModel(false)}>
                <TouchableOpacity
                  style={styles.modalOverlay}
                  activeOpacity={1}
                  onPress={() => setModalVisibleModel(false)}>
                  <View style={styles.modalContent}>
                    <TextInput
                      style={styles.searchInput}
                      placeholder="Search..."
                      onChangeText={handleSearchModel}
                      value={searchTermModel}
                    />

                    <FlatList
                      data={filteredModelCar}
                      keyExtractor={(item, index) => index.toString()}
                      renderItem={({item}) => (
                        <TouchableOpacity
                          style={styles.option}
                          onPress={() => handleSelectOptionModel(item)}>
                          <Text style={{color: 'black'}}>{item.modelName}</Text>
                        </TouchableOpacity>
                      )}
                    />
                  </View>
                </TouchableOpacity>
              </Modal>
            </View>
            {/* End of Model */}

            {/* Trim Section */}
            <View>
              <Text style={{fontSize: 12, color: 'black', padding: 5}}>
                Trim
              </Text>
              <TouchableOpacity
                onPress={() => setModalVisibleTrim(true)}
                style={styles.inputContainer}>
                <TextInput
                  placeholder="Select Model"
                  value={trim.modelName}
                  placeholderTextColor="#575757"
                  editable={false}
                  style={styles.input}
                />
                <Text style={styles.icon}>▼</Text>
              </TouchableOpacity>
              <Modal
                animationType="fade"
                transparent={true}
                visible={modalVisibleTrim}
                onRequestClose={() => setModalVisibleTrim(false)}>
                <TouchableOpacity
                  style={styles.modalOverlay}
                  activeOpacity={1}
                  onPress={() => setModalVisibleTrim(false)}>
                  <View style={styles.modalContent}>
                    <TextInput
                      style={styles.searchInput}
                      placeholder="Search..."
                      onChangeText={handleSearchTrim}
                      placeholderTextColor="#575757"
                      value={searchTermTrim}
                    />

                    <FlatList
                      data={filteredTrimCar}
                      keyExtractor={(item, index) => index.toString()}
                      renderItem={({item}) => (
                        <TouchableOpacity
                          style={styles.option}
                          onPress={() => handleSelectOptionTrim(item)}>
                          <Text style={{color: 'black'}}>{item.modelName}</Text>
                        </TouchableOpacity>
                      )}
                    />
                  </View>
                </TouchableOpacity>
              </Modal>
            </View>
            {/* End of Trim */}
          </View>
        </ScrollView>
      </SafeAreaView>
    </>
  );
};

export default FilterScreen;
