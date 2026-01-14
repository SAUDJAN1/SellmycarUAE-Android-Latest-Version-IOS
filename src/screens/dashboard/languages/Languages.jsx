import {
  SafeAreaView,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  FlatList,
} from 'react-native';

import React, {useState} from 'react';
import styles from './languages.js';
import {useNavigation} from '@react-navigation/native';
import BackArrow from '../../../assets/svg/BackArrow.jsx';


const Languages = () => {
  const navigation = useNavigation();
  // Go back Handle

  // const handleGoBack = () => {
  //   navigation.goBack();
  // };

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
    console.log("called")
  }, 1000); // 1000ms debounce delay

  const handleGoBack = () => {
    debouncedGoBack();
  };

  // End of go back handle

  const [search, setSearch] = useState('');
  const [languages, setLanguages] = useState([
    'English',
    'Croatian',
    'Dutch',
    'Finnish',
    'Bulgarian',
    'Chinese Simplified',
    'Estonian',
    'Catalan',
    'Finnish',
    'Bulgarian',
    'Chinese Simplified',
    'Estonian',
    'Catalan',
    'Finnish',
    'Bulgarian',
    'Chinese Simplified',
    'Estonian',
    'Catalan',
    'Finnish',
    'Bulgarian',
    'Chinese Simplified',
    'Estonian',
    'Catalan',
    'Finnish',
    'Bulgarian',
    'Chinese Simplified',
    'Estonian',
    'Catalan',
    'Finnish',
    'Bulgarian',
    'Chinese Simplified',
    'Estonian',
    'Catalan',
    'Finnish',
    'Bulgarian',
    'Chinese Simplified',
    'Estonian',
    // Add all your languages here
  ]);


  const [selectedLanguage, setSelectedLanguage] = useState('');

  const [filteredLanguages, setFilteredLanguages] = useState(languages);

  const searchFilterFunction = (text) => {
    if (text) {
      const newData = languages.filter((item) => {
        const itemData = item.toUpperCase();
        const textData = text.toUpperCase();
        return itemData.indexOf(textData) > -1;
      });
      setFilteredLanguages(newData);
      setSearch(text);
    } else {
      setFilteredLanguages(languages);
      setSearch(text);
    }
  };
  // console.log(search)

  const handleLanguageSelect = (lang)=>{
    console.log("Get",lang);
    setSearch(lang);
  }

  const renderItem = ({ item }) => (
    <TouchableOpacity style={styles1.item} onPress={()=>{
      handleLanguageSelect(item);
  }}>
      <Text style={styles1.title}>{item}</Text>
    </TouchableOpacity>
  );
  return (
    <SafeAreaView>
      {/* <ScrollView> */}
      {/* <AppHeader /> */}

      <View style={styles.searchArea}>
        <View style={styles.backWrapper}>
          <TouchableOpacity onPress={handleGoBack} style={styles.backContainer}>
            <BackArrow />
            <Text style={[styles.backArrow]}>Back</Text>
          </TouchableOpacity>
        </View>
        <View style={styles.carDetailsArea}>
          <Text style={styles.liveCarText}>Language Setting</Text>
        </View>
        <View style={{marginRight: 11}}></View>
      </View>

      {/* Lang */}

      <View style={styles1.container}>
        <TextInput
          style={styles1.textInputStyle}
          onChangeText={text => searchFilterFunction(text)}
          value={search}
          underlineColorAndroid="transparent"
          placeholder="Type to search"
          placeholderTextColor="#575757"
        />
        <FlatList
          data={filteredLanguages}
          keyExtractor={(item, index) => index.toString()}
          renderItem={renderItem}
        />
      </View>

      {/* end of lang */}
      {/* </ScrollView> */}
    </SafeAreaView>
  );
};

// Add navigationOptions to hide bottom tab navigator
Languages.options = {
  tabBarVisible: false,
};

const styles1 = StyleSheet.create({
  container: {
    backgroundColor: '#fff',
    //   flex: 1,
    height: '90%',
    width: '80%',
    marginLeft: '10%',
    marginTop: 15,
    borderRadius: 5,
    elevation: 5,
  },
  item: {
    padding: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#e9e9e9',
  },
  title: {
    fontSize: 12,
    color:'black'
  },
  textInputStyle: {
    height: 35,
    //   borderWidth: 0.8,
    paddingLeft: 20,
    margin: 5,
   color:'black',
    //   borderColor: primaryColor,
    backgroundColor: '#FFFFFF',
    borderRadius: 5,
    fontSize: 12,
    elevation: 5,
  },
});
export default Languages;
